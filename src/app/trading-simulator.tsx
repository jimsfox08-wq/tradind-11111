'use client'

import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { createChart, CandlestickSeries, LineSeries, HistogramSeries, IChartApi, ISeriesApi, CandlestickData, LineData, HistogramData, Time } from 'lightweight-charts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// ============================================================================
// TYPES
// ============================================================================

interface TradingSimulatorProps {
  accentBg: string
  accentHoverBg: string
}

interface Candle {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface TradingPairConfig {
  symbol: string
  label: string
  startPrice: number
  volatility: number
  decimals: number
  pipSize: number
  type: 'forex' | 'crypto' | 'stock' | 'commodity'
}

interface Position {
  id: string
  symbol: string
  type: 'long' | 'short'
  entryPrice: number
  quantity: number
  stopLoss: number
  takeProfit: number
  openTime: number
}

interface ClosedTrade {
  id: string
  symbol: string
  type: 'long' | 'short'
  entryPrice: number
  exitPrice: number
  quantity: number
  pnl: number
  openTime: number
  closeTime: number
}

interface OrderBookLevel {
  price: number
  volume: number
}

type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1D'
type OrderType = 'market' | 'limit'

// ============================================================================
// CONSTANTS
// ============================================================================

const TRADING_PAIRS: TradingPairConfig[] = [
  { symbol: 'EUR/USD', label: 'EUR/USD', startPrice: 1.0850, volatility: 0.0003, decimals: 5, pipSize: 0.0001, type: 'forex' },
  { symbol: 'GBP/USD', label: 'GBP/USD', startPrice: 1.2650, volatility: 0.0005, decimals: 5, pipSize: 0.0001, type: 'forex' },
  { symbol: 'BTC/USD', label: 'BTC/USD', startPrice: 67500, volatility: 150, decimals: 2, pipSize: 1, type: 'crypto' },
  { symbol: 'AAPL', label: 'AAPL', startPrice: 195, volatility: 0.8, decimals: 2, pipSize: 0.01, type: 'stock' },
  { symbol: 'TSLA', label: 'TSLA', startPrice: 250, volatility: 2.5, decimals: 2, pipSize: 0.01, type: 'stock' },
  { symbol: 'GOLD', label: 'GOLD', startPrice: 2350, volatility: 5, decimals: 2, pipSize: 0.1, type: 'commodity' },
]

const TIMEFRAMES: { id: Timeframe; label: string; seconds: number }[] = [
  { id: '1m', label: '1m', seconds: 60 },
  { id: '5m', label: '5m', seconds: 300 },
  { id: '15m', label: '15m', seconds: 900 },
  { id: '1h', label: '1h', seconds: 3600 },
  { id: '4h', label: '4h', seconds: 14400 },
  { id: '1D', label: '1D', seconds: 86400 },
]

const INITIAL_CAPITAL = 10000

const CHART_COLORS = {
  background: '#0f1420',
  text: '#9ca3af',
  grid: '#1a1f2e',
  border: '#374151',
  upColor: '#10b981',
  downColor: '#ef4444',
  volumeUp: 'rgba(16, 185, 129, 0.3)',
  volumeDown: 'rgba(239, 68, 68, 0.3)',
  sma20: '#f59e0b',
  sma50: '#8b5cf6',
}

// ============================================================================
// PRICE ENGINE
// ============================================================================

function generateCandle(
  prev: Candle,
  config: TradingPairConfig,
  drift: number
): Candle {
  const vol = config.volatility
  const randomWalk = (Math.random() - 0.5) * 2
  // GARCH-like volatility clustering
  const prevReturn = Math.abs((prev.close - prev.open) / prev.open)
  const clusteredVol = vol * (1 + prevReturn * 3 + Math.random() * 0.5)
  const change = prev.close * (drift + clusteredVol * randomWalk)

  const open = prev.close
  const close = open + change

  // Realistic wicks/shadows
  const bodyHigh = Math.max(open, close)
  const bodyLow = Math.min(open, close)
  const bodySize = Math.abs(change)
  const upperWick = bodySize * Math.random() * 0.6
  const lowerWick = bodySize * Math.random() * 0.6
  const high = bodyHigh + upperWick
  const low = bodyLow - lowerWick

  // Volume correlated with price movement
  const baseVolume = config.type === 'crypto' ? 500 : config.type === 'forex' ? 5000 : 2000
  const volume = Math.floor(baseVolume + Math.abs(change / prev.close) * 50000 + Math.random() * baseVolume)

  return {
    time: prev.time + 1,
    open: Math.max(low, open),
    high,
    low,
    close: Math.max(low, Math.min(high, close)),
    volume,
  }
}

function generateHistoricalData(
  config: TradingPairConfig,
  count: number,
  timeframeSeconds: number
): Candle[] {
  const now = Math.floor(Date.now() / 1000)
  const startTime = now - count * timeframeSeconds

  const candles: Candle[] = []
  let drift = (Math.random() - 0.5) * 0.0001
  let volMultiplier = 1

  // First candle
  const firstCandle: Candle = {
    time: startTime,
    open: config.startPrice * (1 + (Math.random() - 0.5) * 0.01),
    high: config.startPrice * (1 + Math.random() * 0.005),
    low: config.startPrice * (1 - Math.random() * 0.005),
    close: config.startPrice,
    volume: Math.floor(1000 + Math.random() * 3000),
  }
  candles.push(firstCandle)

  for (let i = 1; i < count; i++) {
    // Slowly changing drift (mean reversion)
    drift = drift * 0.995 + (Math.random() - 0.5) * 0.00002
    // Occasional volatility spikes
    if (Math.random() < 0.02) {
      volMultiplier = 1.5 + Math.random()
    } else {
      volMultiplier = volMultiplier * 0.98 + 1 * 0.02
    }

    const prev = candles[i - 1]
    // Mean reversion toward start price
    const meanReversionForce = (config.startPrice - prev.close) / config.startPrice * 0.001
    const adjustedDrift = drift + meanReversionForce

    const vol = config.volatility * volMultiplier
    const randomWalk = (Math.random() - 0.5) * 2
    const prevReturn = Math.abs((prev.close - prev.open) / prev.open)
    const clusteredVol = vol * (1 + prevReturn * 2 + Math.random() * 0.3)
    const change = prev.close * (adjustedDrift + clusteredVol * randomWalk)

    const open = prev.close
    const close = open + change
    const bodyHigh = Math.max(open, close)
    const bodyLow = Math.min(open, close)
    const bodySize = Math.abs(change)
    const upperWick = bodySize * Math.random() * 0.5
    const lowerWick = bodySize * Math.random() * 0.5
    const high = bodyHigh + upperWick
    const low = bodyLow - lowerWick

    const baseVolume = config.type === 'crypto' ? 500 : config.type === 'forex' ? 5000 : 2000
    const volume = Math.floor(baseVolume + Math.abs(change / prev.close) * 50000 + Math.random() * baseVolume)

    candles.push({
      time: startTime + i * timeframeSeconds,
      open: Math.max(low, open),
      high,
      low,
      close: Math.max(low, Math.min(high, close)),
      volume,
    })
  }

  return candles
}

function computeSMA(data: Candle[], period: number): LineData<Time>[] {
  const result: LineData<Time>[] = []
  for (let i = period - 1; i < data.length; i++) {
    let sum = 0
    for (let j = i - period + 1; j <= i; j++) {
      sum += data[j].close
    }
    result.push({ time: data[i].time as Time, value: sum / period })
  }
  return result
}

function generateOrderBook(
  currentPrice: number,
  config: TradingPairConfig
): { bids: OrderBookLevel[]; asks: OrderBookLevel[] } {
  const bids: OrderBookLevel[] = []
  const asks: OrderBookLevel[] = []
  const spread = config.volatility * (1 + Math.random() * 0.5)
  const levels = 6 + Math.floor(Math.random() * 3)

  let bidPrice = currentPrice - spread * 0.5
  let askPrice = currentPrice + spread * 0.5

  for (let i = 0; i < levels; i++) {
    const bidVolume = Math.floor(500 + Math.random() * 5000 + (levels - i) * 1000)
    const askVolume = Math.floor(500 + Math.random() * 5000 + (levels - i) * 1000)

    bids.push({ price: bidPrice, volume: bidVolume })
    asks.push({ price: askPrice, volume: askVolume })

    bidPrice -= config.pipSize * (1 + Math.floor(Math.random() * 3))
    askPrice += config.pipSize * (1 + Math.floor(Math.random() * 3))
  }

  return { bids, asks }
}

// ============================================================================
// FORMAT HELPERS
// ============================================================================

function formatPrice(price: number, decimals: number): string {
  return price.toFixed(decimals)
}

function formatVolume(vol: number): string {
  if (vol >= 1000000) return (vol / 1000000).toFixed(1) + 'M'
  if (vol >= 1000) return (vol / 1000).toFixed(1) + 'K'
  return vol.toString()
}

function formatPnL(pnl: number): string {
  const sign = pnl >= 0 ? '+' : ''
  return `${sign}${pnl.toFixed(2)} €`
}

function formatPercent(pct: number): string {
  const sign = pct >= 0 ? '+' : ''
  return `${sign}${pct.toFixed(2)}%`
}

function getPairConfig(symbol: string): TradingPairConfig {
  return TRADING_PAIRS.find(p => p.symbol === symbol) || TRADING_PAIRS[0]
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TradingSimulator({ accentBg, accentHoverBg }: TradingSimulatorProps) {
  // --- State ---
  const [selectedPair, setSelectedPair] = useState<string>('EUR/USD')
  const [timeframe, setTimeframe] = useState<Timeframe>('15m')
  const [candleData, setCandleData] = useState<Map<string, Candle[]>>(new Map())
  const [drifts, setDrifts] = useState<Map<string, number>>(new Map())
  const [volMultipliers, setVolMultipliers] = useState<Map<string, number>>(new Map())
  const [orderType, setOrderType] = useState<OrderType>('market')
  const [orderSide, setOrderSide] = useState<'long' | 'short'>('long')
  const [quantity, setQuantity] = useState<string>('1')
  const [limitPrice, setLimitPrice] = useState<string>('')
  const [stopLoss, setStopLoss] = useState<string>('')
  const [takeProfit, setTakeProfit] = useState<string>('')
  const [positions, setPositions] = useState<Position[]>([])
  const [closedTrades, setClosedTrades] = useState<ClosedTrade[]>([])
  const [capital, setCapital] = useState<number>(INITIAL_CAPITAL)
  const [portfolioHistory, setPortfolioHistory] = useState<number[]>([INITIAL_CAPITAL])
  const [orderBookSeed, setOrderBookSeed] = useState<number>(0)

  // --- Refs ---
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const initializedRef = useRef<boolean>(false)
  const chartRef = useRef<IChartApi | null>(null)
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick', Time> | null>(null)
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram', Time> | null>(null)
  const sma20SeriesRef = useRef<ISeriesApi<'Line', Time> | null>(null)
  const sma50SeriesRef = useRef<ISeriesApi<'Line', Time> | null>(null)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const pairChangeCountRef = useRef<number>(0)
  const prevTimeframeRef = useRef<Timeframe>(timeframe)

  // --- Derived ---
  const currentConfig = useMemo(() => getPairConfig(selectedPair), [selectedPair])
  const currentCandles = useMemo(() => candleData.get(selectedPair) || [], [candleData, selectedPair])
  const currentPrice = useMemo(() => {
    const candles = candleData.get(selectedPair)
    return candles && candles.length > 0 ? candles[candles.length - 1].close : currentConfig.startPrice
  }, [candleData, selectedPair, currentConfig])

  const priceChange = useMemo(() => {
    const candles = candleData.get(selectedPair)
    if (!candles || candles.length < 2) return { change: 0, percent: 0 }
    const prev = candles[candles.length - 2].close
    const curr = candles[candles.length - 1].close
    return { change: curr - prev, percent: ((curr - prev) / prev) * 100 }
  }, [candleData, selectedPair])

  // --- P&L Calculations ---
  const getPositionPnL = useCallback((pos: Position): number => {
    const candles = candleData.get(pos.symbol)
    const currentP = candles && candles.length > 0 ? candles[candles.length - 1].close : pos.entryPrice
    const config = getPairConfig(pos.symbol)
    if (pos.type === 'long') {
      return (currentP - pos.entryPrice) * pos.quantity * (config.type === 'forex' ? 10000 : 1)
    } else {
      return (pos.entryPrice - currentP) * pos.quantity * (config.type === 'forex' ? 10000 : 1)
    }
  }, [candleData])

  const totalUnrealizedPnL = useMemo(() => {
    return positions.reduce((sum, pos) => sum + getPositionPnL(pos), 0)
  }, [positions, getPositionPnL])

  const totalRealizedPnL = useMemo(() => {
    return closedTrades.reduce((sum, t) => sum + t.pnl, 0)
  }, [closedTrades])

  const currentEquity = capital + totalUnrealizedPnL

  const winRate = useMemo(() => {
    if (closedTrades.length === 0) return 0
    return (closedTrades.filter(t => t.pnl > 0).length / closedTrades.length) * 100
  }, [closedTrades])

  // --- Reinitialize on timeframe change ---
  useEffect(() => {
    if (prevTimeframeRef.current !== timeframe) {
      prevTimeframeRef.current = timeframe
      initializedRef.current = false
    }
  }, [timeframe])

  // --- Real-time updates (also handles initialization) ---
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    const updateInterval = timeframe === '1m' ? 1000 : timeframe === '5m' ? 2000 : 1500

    intervalRef.current = setInterval(() => {
      // Check if initialization is needed
      if (!initializedRef.current) {
        const newCandleData = new Map<string, Candle[]>()
        const newDrifts = new Map<string, number>()
        const newVolMultipliers = new Map<string, number>()

        const tfSeconds = TIMEFRAMES.find(t => t.id === timeframe)?.seconds || 900

        TRADING_PAIRS.forEach(pair => {
          const data = generateHistoricalData(pair, 200, tfSeconds)
          newCandleData.set(pair.symbol, data)
          newDrifts.set(pair.symbol, (Math.random() - 0.5) * 0.0001)
          newVolMultipliers.set(pair.symbol, 1)
        })

        setCandleData(newCandleData)
        setDrifts(newDrifts)
        setVolMultipliers(newVolMultipliers)
        initializedRef.current = true
        return
      }

      setCandleData(prev => {
        const next = new Map(prev)
        const tfSeconds = TIMEFRAMES.find(t => t.id === timeframe)?.seconds || 900

        TRADING_PAIRS.forEach(pair => {
          const candles = next.get(pair.symbol) || []
          if (candles.length === 0) return

          const lastCandle = candles[candles.length - 1]
          const currentDrift = drifts.get(pair.symbol) || 0
          let currentVol = volMultipliers.get(pair.symbol) || 1

          // Update drift
          const newDrift = currentDrift * 0.998 + (Math.random() - 0.5) * 0.00002
          setDrifts(d => {
            const nd = new Map(d)
            nd.set(pair.symbol, newDrift)
            return nd
          })

          // Volatility spikes
          if (Math.random() < 0.03) {
            currentVol = 1.5 + Math.random()
          } else {
            currentVol = currentVol * 0.97 + 1 * 0.03
          }
          setVolMultipliers(v => {
            const nv = new Map(v)
            nv.set(pair.symbol, currentVol)
            return nv
          })

          // Mean reversion
          const meanReversionForce = (pair.startPrice - lastCandle.close) / pair.startPrice * 0.001
          const adjustedDrift = newDrift + meanReversionForce

          const vol = pair.volatility * currentVol
          const randomWalk = (Math.random() - 0.5) * 2
          const prevReturn = Math.abs((lastCandle.close - lastCandle.open) / lastCandle.open)
          const clusteredVol = vol * (1 + prevReturn * 2 + Math.random() * 0.3)
          const change = lastCandle.close * (adjustedDrift + clusteredVol * randomWalk)

          const open = lastCandle.close
          const close = open + change
          const bodyHigh = Math.max(open, close)
          const bodyLow = Math.min(open, close)
          const bodySize = Math.abs(change)
          const upperWick = bodySize * Math.random() * 0.5
          const lowerWick = bodySize * Math.random() * 0.5
          const high = bodyHigh + upperWick
          const low = Math.max(0, bodyLow - lowerWick)

          const baseVolume = pair.type === 'crypto' ? 500 : pair.type === 'forex' ? 5000 : 2000
          const volume = Math.floor(baseVolume + Math.abs(change / lastCandle.close) * 50000 + Math.random() * baseVolume)

          // Sometimes update last candle, sometimes add new one
          const shouldAddNew = Math.random() < 0.15

          if (shouldAddNew) {
            const newCandle: Candle = {
              time: lastCandle.time + tfSeconds,
              open: Math.max(low, open),
              high,
              low,
              close: Math.max(low, Math.min(high, close)),
              volume,
            }
            next.set(pair.symbol, [...candles.slice(-300), newCandle])
          } else {
            // Update current candle
            const updated: Candle = {
              ...lastCandle,
              high: Math.max(lastCandle.high, high),
              low: Math.min(lastCandle.low, low),
              close: Math.max(lastCandle.low, Math.min(lastCandle.high, close)),
              volume: lastCandle.volume + Math.floor(volume * 0.1),
            }
            const newCandles = [...candles]
            newCandles[newCandles.length - 1] = updated
            next.set(pair.symbol, newCandles)
          }
        })

        return next
      })

      // Update order book seed to trigger re-computation
      setOrderBookSeed(s => s + 1)

      // Update portfolio history
      setPortfolioHistory(prev => [...prev.slice(-100), capital + totalUnrealizedPnL])
    }, updateInterval)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [timeframe, selectedPair, drifts, volMultipliers, candleData, currentConfig, capital, totalUnrealizedPnL])

  // --- Chart ---
  useEffect(() => {
    if (!chartContainerRef.current) return

    // Cleanup previous
    if (chartRef.current) {
      chartRef.current.remove()
      chartRef.current = null
    }

    const container = chartContainerRef.current
    const rect = container.getBoundingClientRect()

    const chart = createChart(container, {
      width: rect.width,
      height: rect.height,
      layout: {
        background: { color: CHART_COLORS.background },
        textColor: CHART_COLORS.text,
        fontSize: 12,
      },
      grid: {
        vertLines: { color: CHART_COLORS.grid },
        horzLines: { color: CHART_COLORS.grid },
      },
      crosshair: {
        mode: 0,
        vertLine: { color: '#6b7280', width: 1, style: 2 },
        horzLine: { color: '#6b7280', width: 1, style: 2 },
      },
      rightPriceScale: {
        borderColor: CHART_COLORS.border,
        scaleMargins: { top: 0.1, bottom: 0.25 },
      },
      leftPriceScale: {
        visible: false,
      },
      timeScale: {
        borderColor: CHART_COLORS.border,
        timeVisible: true,
        secondsVisible: false,
      },
    })

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: CHART_COLORS.upColor,
      downColor: CHART_COLORS.downColor,
      borderUpColor: CHART_COLORS.upColor,
      borderDownColor: CHART_COLORS.downColor,
      wickUpColor: CHART_COLORS.upColor,
      wickDownColor: CHART_COLORS.downColor,
    })

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: 'volume',
    })

    chart.priceScale('volume').applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    })

    const sma20Series = chart.addSeries(LineSeries, {
      color: CHART_COLORS.sma20,
      lineWidth: 1,
      priceLineVisible: false,
      lastValueVisible: false,
      crosshairMarkerVisible: false,
    })

    const sma50Series = chart.addSeries(LineSeries, {
      color: CHART_COLORS.sma50,
      lineWidth: 1,
      priceLineVisible: false,
      lastValueVisible: false,
      crosshairMarkerVisible: false,
    })

    chartRef.current = chart
    candleSeriesRef.current = candlestickSeries
    volumeSeriesRef.current = volumeSeries
    sma20SeriesRef.current = sma20Series
    sma50SeriesRef.current = sma50Series

    // Resize observer
    const ro = new ResizeObserver(entries => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect
        if (chartRef.current) {
          chartRef.current.applyOptions({ width, height })
        }
      }
    })
    ro.observe(container)
    resizeObserverRef.current = ro

    return () => {
      ro.disconnect()
      if (chartRef.current) {
        chartRef.current.remove()
        chartRef.current = null
      }
    }
  }, [selectedPair, timeframe])

  // --- Update chart data ---
  useEffect(() => {
    if (!candleSeriesRef.current || !volumeSeriesRef.current) return

    const candles = candleData.get(selectedPair)
    if (!candles || candles.length === 0) return

    const candleChartData: CandlestickData<Time>[] = candles.map(c => ({
      time: c.time as Time,
      open: c.open,
      high: c.high,
      low: c.low,
      close: c.close,
    }))

    const volumeData: HistogramData<Time>[] = candles.map(c => ({
      time: c.time as Time,
      value: c.volume,
      color: c.close >= c.open ? CHART_COLORS.volumeUp : CHART_COLORS.volumeDown,
    }))

    const sma20Data = computeSMA(candles, 20)
    const sma50Data = computeSMA(candles, 50)

    candleSeriesRef.current.setData(candleChartData)
    volumeSeriesRef.current.setData(volumeData)
    sma20SeriesRef.current?.setData(sma20Data)
    sma50SeriesRef.current?.setData(sma50Data)

    // Increment pair change counter to force re-fit
    pairChangeCountRef.current++

    if (chartRef.current) {
      chartRef.current.timeScale().fitContent()
    }
  }, [candleData, selectedPair, timeframe])

  // --- Order book (computed) ---
  const orderBook = useMemo(() => {
    return generateOrderBook(currentPrice, currentConfig)
  }, [selectedPair, currentPrice, currentConfig, orderBookSeed])

  // --- Actions ---
  const closePosition = useCallback((id: string) => {
    setPositions(prev => {
      const pos = prev.find(p => p.id === id)
      if (!pos) return prev

      const candles = candleData.get(pos.symbol)
      const exitPrice = candles && candles.length > 0 ? candles[candles.length - 1].close : pos.entryPrice
      const config = getPairConfig(pos.symbol)
      const multiplier = config.type === 'forex' ? 10000 : 1

      const pnl = pos.type === 'long'
        ? (exitPrice - pos.entryPrice) * pos.quantity * multiplier
        : (pos.entryPrice - exitPrice) * pos.quantity * multiplier

      const closedTrade: ClosedTrade = {
        id: `trade-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        symbol: pos.symbol,
        type: pos.type,
        entryPrice: pos.entryPrice,
        exitPrice,
        quantity: pos.quantity,
        pnl,
        openTime: pos.openTime,
        closeTime: Date.now(),
      }

      setClosedTrades(ct => [...ct, closedTrade])
      setCapital(c => c + pnl)

      return prev.filter(p => p.id !== id)
    })
  }, [candleData])

  // --- Check SL/TP hits ---
  useEffect(() => {
    const positionsToClose: Position[] = []

    positions.forEach(pos => {
      const candles = candleData.get(pos.symbol)
      if (!candles || candles.length === 0) return
      const currentP = candles[candles.length - 1].close

      if (pos.type === 'long') {
        if (pos.stopLoss > 0 && currentP <= pos.stopLoss) positionsToClose.push(pos)
        if (pos.takeProfit > 0 && currentP >= pos.takeProfit) positionsToClose.push(pos)
      } else {
        if (pos.stopLoss > 0 && currentP >= pos.stopLoss) positionsToClose.push(pos)
        if (pos.takeProfit > 0 && currentP <= pos.takeProfit) positionsToClose.push(pos)
      }
    })

    if (positionsToClose.length > 0) {
      positionsToClose.forEach(pos => {
        closePosition(pos.id)
      })
    }
  }, [candleData, positions, closePosition])

  const placeOrder = useCallback(() => {
    const qty = parseFloat(quantity)
    if (isNaN(qty) || qty <= 0) return

    const config = getPairConfig(selectedPair)
    const entryPrice = orderType === 'limit' ? parseFloat(limitPrice) : currentPrice
    if (orderType === 'limit' && (isNaN(entryPrice) || entryPrice <= 0)) return

    const sl = parseFloat(stopLoss) || 0
    const tp = parseFloat(takeProfit) || 0

    const newPosition: Position = {
      id: `pos-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      symbol: selectedPair,
      type: orderSide,
      entryPrice,
      quantity: qty,
      stopLoss: sl,
      takeProfit: tp,
      openTime: Date.now(),
    }

    setPositions(prev => [...prev, newPosition])

    // Reset inputs
    setQuantity('1')
    setLimitPrice('')
    setStopLoss('')
    setTakeProfit('')
  }, [quantity, orderType, limitPrice, currentPrice, stopLoss, takeProfit, selectedPair, orderSide])

  // --- Calculated values for trading panel ---
  const marginRequired = useMemo(() => {
    const qty = parseFloat(quantity) || 0
    const entry = orderType === 'limit' ? parseFloat(limitPrice) || currentPrice : currentPrice
    const config = getPairConfig(selectedPair)
    const multiplier = config.type === 'forex' ? 10000 : 1
    return entry * qty / (multiplier > 1 ? 100 : 50)
  }, [quantity, orderType, limitPrice, currentPrice, selectedPair])

  const riskReward = useMemo(() => {
    const entry = orderType === 'limit' ? parseFloat(limitPrice) || currentPrice : currentPrice
    const sl = parseFloat(stopLoss) || 0
    const tp = parseFloat(takeProfit) || 0
    if (sl === 0 || tp === 0) return null
    const risk = Math.abs(entry - sl)
    const reward = Math.abs(tp - entry)
    if (risk === 0) return null
    return reward / risk
  }, [orderType, limitPrice, currentPrice, stopLoss, takeProfit])

  const potentialProfit = useMemo(() => {
    const qty = parseFloat(quantity) || 0
    const entry = orderType === 'limit' ? parseFloat(limitPrice) || currentPrice : currentPrice
    const tp = parseFloat(takeProfit) || 0
    const config = getPairConfig(selectedPair)
    const multiplier = config.type === 'forex' ? 10000 : 1
    if (tp === 0) return null
    const profit = orderSide === 'long'
      ? (tp - entry) * qty * (multiplier > 1 ? 1 : 1)
      : (entry - tp) * qty * (multiplier > 1 ? 1 : 1)
    return profit
  }, [quantity, orderType, limitPrice, currentPrice, takeProfit, orderSide, selectedPair])

  const potentialLoss = useMemo(() => {
    const qty = parseFloat(quantity) || 0
    const entry = orderType === 'limit' ? parseFloat(limitPrice) || currentPrice : currentPrice
    const sl = parseFloat(stopLoss) || 0
    const config = getPairConfig(selectedPair)
    const multiplier = config.type === 'forex' ? 10000 : 1
    if (sl === 0) return null
    const loss = orderSide === 'long'
      ? (entry - sl) * qty * (multiplier > 1 ? 1 : 1)
      : (sl - entry) * qty * (multiplier > 1 ? 1 : 1)
    return -Math.abs(loss)
  }, [quantity, orderType, limitPrice, currentPrice, stopLoss, orderSide, selectedPair])

  // --- Mini equity curve (simple SVG) ---
  const renderEquityCurve = () => {
    const data = portfolioHistory.slice(-50)
    if (data.length < 2) return null

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1
    const w = 200
    const h = 50
    const padding = 2

    const points = data.map((v, i) => {
      const x = padding + (i / (data.length - 1)) * (w - 2 * padding)
      const y = h - padding - ((v - min) / range) * (h - 2 * padding)
      return `${x},${y}`
    }).join(' ')

    const isPositive = data[data.length - 1] >= INITIAL_CAPITAL

    return (
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} className="mt-2">
        <polyline
          points={points}
          fill="none"
          stroke={isPositive ? '#10b981' : '#ef4444'}
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  // --- Get price for any pair ---
  const getPairPrice = (symbol: string): number => {
    const candles = candleData.get(symbol)
    return candles && candles.length > 0 ? candles[candles.length - 1].close : getPairConfig(symbol).startPrice
  }

  const getPairChangePercent = (symbol: string): number => {
    const candles = candleData.get(symbol)
    if (!candles || candles.length < 2) return 0
    const prev = candles[candles.length - 2].close
    const curr = candles[candles.length - 1].close
    return ((curr - prev) / prev) * 100
  }

  // --- OHLC display ---
  const lastCandle = currentCandles.length > 0 ? currentCandles[currentCandles.length - 1] : null

  // ========================================================================
  // RENDER
  // ========================================================================
  return (
    <div className="w-full">
      {/* ---- PAIR SELECTOR ---- */}
      <div className="flex flex-wrap gap-2 mb-3 px-1">
        {TRADING_PAIRS.map(pair => {
          const price = getPairPrice(pair.symbol)
          const changePct = getPairChangePercent(pair.symbol)
          const isActive = selectedPair === pair.symbol
          return (
            <button
              key={pair.symbol}
              onClick={() => setSelectedPair(pair.symbol)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-sm ${
                isActive
                  ? `${accentBg} border-transparent text-white`
                  : 'bg-[#1a1f2e] border-gray-700/50 text-gray-300 hover:bg-[#222840]'
              }`}
            >
              <span className="font-semibold">{pair.label}</span>
              <span className="font-mono text-xs">{formatPrice(price, pair.decimals)}</span>
              <span className={`text-xs font-medium ${changePct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {formatPercent(changePct)}
              </span>
            </button>
          )
        })}
      </div>

      {/* ---- MAIN LAYOUT ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        {/* LEFT: Chart + Trading Panel + Portfolio */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          {/* ---- CHART ---- */}
          <Card className="bg-[#0f1420] border-gray-700/50 overflow-hidden">
            <CardContent className="p-0">
              {/* OHLC bar */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2 border-b border-gray-700/30 text-xs">
                <span className="text-gray-500 font-medium">{selectedPair}</span>
                {lastCandle && (
                  <>
                    <span className="text-gray-400">
                      O <span className="text-white font-mono">{formatPrice(lastCandle.open, currentConfig.decimals)}</span>
                    </span>
                    <span className="text-gray-400">
                      H <span className="text-white font-mono">{formatPrice(lastCandle.high, currentConfig.decimals)}</span>
                    </span>
                    <span className="text-gray-400">
                      L <span className="text-white font-mono">{formatPrice(lastCandle.low, currentConfig.decimals)}</span>
                    </span>
                    <span className={`font-medium ${lastCandle.close >= lastCandle.open ? 'text-emerald-400' : 'text-red-400'}`}>
                      C <span className="font-mono">{formatPrice(lastCandle.close, currentConfig.decimals)}</span>
                    </span>
                    <span className="text-gray-400">
                      Vol <span className="text-white font-mono">{formatVolume(lastCandle.volume)}</span>
                    </span>
                  </>
                )}
                <div className="ml-auto flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] border-amber-500/50 text-amber-400">
                    SMA 20
                  </Badge>
                  <Badge variant="outline" className="text-[10px] border-purple-500/50 text-purple-400">
                    SMA 50
                  </Badge>
                </div>
              </div>

              {/* Timeframe selector */}
              <div className="flex items-center gap-1 px-3 py-1.5 border-b border-gray-700/30">
                {TIMEFRAMES.map(tf => (
                  <button
                    key={tf.id}
                    onClick={() => setTimeframe(tf.id)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      timeframe === tf.id
                        ? `${accentBg} text-white`
                        : 'text-gray-400 hover:text-white hover:bg-[#1a1f2e]'
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>

              {/* Chart container */}
              <div
                ref={chartContainerRef}
                className="w-full"
                style={{ height: '450px' }}
              />
            </CardContent>
          </Card>

          {/* ---- BOTTOM LEFT: Trading Panel + Portfolio ---- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* ---- TRADING PANEL ---- */}
            <Card className="bg-[#0f1420] border-gray-700/50">
              <CardHeader className="p-3 pb-2">
                <CardTitle className="text-sm text-white flex items-center gap-2">
                  📋 Panneau de Trading
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                {/* Order type tabs */}
                <Tabs value={orderType} onValueChange={v => setOrderType(v as OrderType)} className="mb-3">
                  <TabsList className="bg-[#1a1f2e] h-8 w-full">
                    <TabsTrigger value="market" className="text-xs data-[state=active]:bg-emerald-600 data-[state=active]:text-white flex-1">
                      Marché
                    </TabsTrigger>
                    <TabsTrigger value="limit" className="text-xs data-[state=active]:bg-amber-600 data-[state=active]:text-white flex-1">
                      Limite
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                {/* Side buttons */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <Button
                    onClick={() => setOrderSide('long')}
                    className={`h-9 text-sm font-bold ${
                      orderSide === 'long'
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30'
                    }`}
                  >
                    ↑ ACHAT / LONG
                  </Button>
                  <Button
                    onClick={() => setOrderSide('short')}
                    className={`h-9 text-sm font-bold ${
                      orderSide === 'short'
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                    }`}
                  >
                    ↓ VENTE / SHORT
                  </Button>
                </div>

                {/* Inputs */}
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs text-gray-400 mb-1">Quantité</Label>
                      <Input
                        value={quantity}
                        onChange={e => setQuantity(e.target.value)}
                        type="number"
                        min="0.01"
                        step="0.01"
                        className="h-8 text-sm bg-[#1a1f2e] border-gray-700/50 text-white font-mono"
                      />
                    </div>
                    {orderType === 'limit' && (
                      <div>
                        <Label className="text-xs text-gray-400 mb-1">Prix Limite</Label>
                        <Input
                          value={limitPrice}
                          onChange={e => setLimitPrice(e.target.value)}
                          type="number"
                          step={currentConfig.pipSize}
                          placeholder={formatPrice(currentPrice, currentConfig.decimals)}
                          className="h-8 text-sm bg-[#1a1f2e] border-gray-700/50 text-white font-mono"
                        />
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs text-gray-400 mb-1">Stop Loss</Label>
                      <Input
                        value={stopLoss}
                        onChange={e => setStopLoss(e.target.value)}
                        type="number"
                        step={currentConfig.pipSize}
                        placeholder="—"
                        className="h-8 text-sm bg-[#1a1f2e] border-gray-700/50 text-white font-mono"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-gray-400 mb-1">Take Profit</Label>
                      <Input
                        value={takeProfit}
                        onChange={e => setTakeProfit(e.target.value)}
                        type="number"
                        step={currentConfig.pipSize}
                        placeholder="—"
                        className="h-8 text-sm bg-[#1a1f2e] border-gray-700/50 text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Calculations */}
                <div className="mt-3 p-2 bg-[#1a1f2e] rounded-lg text-xs space-y-1">
                  <div className="flex justify-between text-gray-400">
                    <span>Marge requise</span>
                    <span className="text-white font-mono">{marginRequired.toFixed(2)} €</span>
                  </div>
                  {riskReward !== null && (
                    <div className="flex justify-between text-gray-400">
                      <span>Risque/Récompense</span>
                      <span className="text-white font-mono">1:{riskReward.toFixed(2)}</span>
                    </div>
                  )}
                  {potentialProfit !== null && (
                    <div className="flex justify-between text-gray-400">
                      <span>Profit potentiel</span>
                      <span className="text-emerald-400 font-mono">{formatPnL(potentialProfit)}</span>
                    </div>
                  )}
                  {potentialLoss !== null && (
                    <div className="flex justify-between text-gray-400">
                      <span>Perte potentielle</span>
                      <span className="text-red-400 font-mono">{formatPnL(potentialLoss)}</span>
                    </div>
                  )}
                </div>

                {/* Place order button */}
                <Button
                  onClick={placeOrder}
                  className={`w-full mt-3 h-10 text-sm font-bold ${
                    orderSide === 'long'
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                  }`}
                >
                  {orderSide === 'long' ? '↑ Acheter / Long' : '↓ Vendre / Short'} {selectedPair}
                </Button>
              </CardContent>
            </Card>

            {/* ---- PORTFOLIO SUMMARY ---- */}
            <Card className="bg-[#0f1420] border-gray-700/50">
              <CardHeader className="p-3 pb-2">
                <CardTitle className="text-sm text-white flex items-center gap-2">
                  💰 Portefeuille
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-[#1a1f2e] rounded-lg p-2.5">
                    <p className="text-[10px] text-gray-500 mb-0.5">Capital initial</p>
                    <p className="text-white font-bold text-sm font-mono">
                      {INITIAL_CAPITAL.toLocaleString('fr-FR')} €
                    </p>
                  </div>
                  <div className="bg-[#1a1f2e] rounded-lg p-2.5">
                    <p className="text-[10px] text-gray-500 mb-0.5">Capitaux propres</p>
                    <p className="text-white font-bold text-sm font-mono">
                      {currentEquity.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €
                    </p>
                  </div>
                  <div className="bg-[#1a1f2e] rounded-lg p-2.5">
                    <p className="text-[10px] text-gray-500 mb-0.5">P&L Réalisé</p>
                    <p className={`font-bold text-sm font-mono ${totalRealizedPnL >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {formatPnL(totalRealizedPnL)}
                    </p>
                  </div>
                  <div className="bg-[#1a1f2e] rounded-lg p-2.5">
                    <p className="text-[10px] text-gray-500 mb-0.5">P&L Non-réalisé</p>
                    <p className={`font-bold text-sm font-mono ${totalUnrealizedPnL >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {formatPnL(totalUnrealizedPnL)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-[#1a1f2e] rounded-lg p-2.5">
                    <p className="text-[10px] text-gray-500 mb-0.5">Taux de réussite</p>
                    <p className={`font-bold text-sm font-mono ${winRate >= 50 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {winRate.toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-[#1a1f2e] rounded-lg p-2.5">
                    <p className="text-[10px] text-gray-500 mb-0.5">Trades clôturés</p>
                    <p className="text-white font-bold text-sm font-mono">
                      {closedTrades.length}
                    </p>
                  </div>
                </div>

                {/* Equity curve */}
                <div>
                  <p className="text-[10px] text-gray-500 mb-1">Courbe de capitaux propres</p>
                  <div className="bg-[#1a1f2e] rounded-lg p-2">
                    {renderEquityCurve()}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* RIGHT: Order Book + Positions + Trade History */}
        <div className="flex flex-col gap-3">
          {/* ---- ORDER BOOK ---- */}
          <Card className="bg-[#0f1420] border-gray-700/50">
            <CardHeader className="p-3 pb-2">
              <CardTitle className="text-sm text-white flex items-center gap-2">
                📖 Carnet d&apos;Ordres
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <div className="space-y-0.5">
                {/* Header */}
                <div className="flex justify-between text-[10px] text-gray-500 px-1 mb-1">
                  <span>Prix</span>
                  <span>Volume</span>
                </div>

                {/* Asks (reversed - highest first) */}
                {[...orderBook.asks].reverse().map((level, i) => {
                  const maxVol = Math.max(...orderBook.asks.map(l => l.volume), 1)
                  const widthPct = (level.volume / maxVol) * 100
                  return (
                    <div key={`ask-${i}`} className="relative flex justify-between items-center px-1 py-0.5 text-xs">
                      <div
                        className="absolute right-0 top-0 bottom-0 bg-red-500/10"
                        style={{ width: `${widthPct}%` }}
                      />
                      <span className="relative text-red-400 font-mono">{formatPrice(level.price, currentConfig.decimals)}</span>
                      <span className="relative text-gray-400 font-mono">{formatVolume(level.volume)}</span>
                    </div>
                  )
                })}

                {/* Spread */}
                {orderBook.asks.length > 0 && orderBook.bids.length > 0 && (
                  <div className="flex justify-between items-center px-1 py-1 border-y border-gray-700/30 my-1">
                    <span className="text-[10px] text-gray-500">Spread</span>
                    <span className="text-xs text-amber-400 font-mono">
                      {formatPrice(orderBook.asks[0].price - orderBook.bids[0].price, currentConfig.decimals)}
                    </span>
                  </div>
                )}

                {/* Bids */}
                {orderBook.bids.map((level, i) => {
                  const maxVol = Math.max(...orderBook.bids.map(l => l.volume), 1)
                  const widthPct = (level.volume / maxVol) * 100
                  return (
                    <div key={`bid-${i}`} className="relative flex justify-between items-center px-1 py-0.5 text-xs">
                      <div
                        className="absolute right-0 top-0 bottom-0 bg-emerald-500/10"
                        style={{ width: `${widthPct}%` }}
                      />
                      <span className="relative text-emerald-400 font-mono">{formatPrice(level.price, currentConfig.decimals)}</span>
                      <span className="relative text-gray-400 font-mono">{formatVolume(level.volume)}</span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* ---- POSITIONS ---- */}
          <Card className="bg-[#0f1420] border-gray-700/50">
            <CardHeader className="p-3 pb-2">
              <CardTitle className="text-sm text-white flex items-center gap-2">
                📊 Positions Ouvertes
                {positions.length > 0 && (
                  <Badge variant="secondary" className="text-[10px] bg-gray-700 text-gray-300">
                    {positions.length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              {positions.length === 0 ? (
                <p className="text-xs text-gray-500 text-center py-4">Aucune position ouverte</p>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-2 custom-scrollbar">
                  {positions.map(pos => {
                    const pnl = getPositionPnL(pos)
                    const config = getPairConfig(pos.symbol)
                    const posCurrentPrice = getPairPrice(pos.symbol)
                    return (
                      <div key={pos.id} className="bg-[#1a1f2e] rounded-lg p-2 text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-white">{pos.symbol}</span>
                            <Badge
                              variant="outline"
                              className={`text-[9px] px-1 py-0 ${
                                pos.type === 'long'
                                  ? 'border-emerald-500/50 text-emerald-400'
                                  : 'border-red-500/50 text-red-400'
                              }`}
                            >
                              {pos.type === 'long' ? 'LONG' : 'SHORT'}
                            </Badge>
                          </div>
                          <span className={`font-bold font-mono ${pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {formatPnL(pnl)}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-500">
                          <span>Entrée: <span className="text-gray-300 font-mono">{formatPrice(pos.entryPrice, config.decimals)}</span></span>
                          <span>Actuel: <span className="text-gray-300 font-mono">{formatPrice(posCurrentPrice, config.decimals)}</span></span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <div className="flex gap-2 text-gray-500">
                            {pos.stopLoss > 0 && <span>SL: <span className="text-red-400 font-mono">{formatPrice(pos.stopLoss, config.decimals)}</span></span>}
                            {pos.takeProfit > 0 && <span>TP: <span className="text-emerald-400 font-mono">{formatPrice(pos.takeProfit, config.decimals)}</span></span>}
                          </div>
                          <Button
                            onClick={() => closePosition(pos.id)}
                            variant="ghost"
                            size="sm"
                            className="h-5 text-[10px] text-red-400 hover:text-red-300 hover:bg-red-500/10 px-1.5"
                          >
                            Fermer
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {positions.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-700/30 flex justify-between items-center text-xs">
                  <span className="text-gray-400">P&L Total</span>
                  <span className={`font-bold font-mono ${totalUnrealizedPnL >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatPnL(totalUnrealizedPnL)}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ---- TRADE HISTORY ---- */}
          <Card className="bg-[#0f1420] border-gray-700/50">
            <CardHeader className="p-3 pb-2">
              <CardTitle className="text-sm text-white flex items-center gap-2">
                📜 Historique des Trades
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              {closedTrades.length === 0 ? (
                <p className="text-xs text-gray-500 text-center py-4">Aucun trade clôturé</p>
              ) : (
                <div className="max-h-48 overflow-y-auto space-y-1.5 custom-scrollbar">
                  {[...closedTrades].reverse().map(trade => {
                    const config = getPairConfig(trade.symbol)
                    const duration = Math.round((trade.closeTime - trade.openTime) / 1000)
                    const durationStr = duration >= 60 ? `${Math.floor(duration / 60)}m ${duration % 60}s` : `${duration}s`
                    return (
                      <div key={trade.id} className="flex justify-between items-center bg-[#1a1f2e] rounded px-2 py-1.5 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white font-medium">{trade.symbol}</span>
                          <Badge
                            variant="outline"
                            className={`text-[8px] px-0.5 py-0 ${
                              trade.type === 'long'
                                ? 'border-emerald-500/50 text-emerald-400'
                                : 'border-red-500/50 text-red-400'
                            }`}
                          >
                            {trade.type === 'long' ? 'L' : 'S'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">{durationStr}</span>
                          <span className={`font-bold font-mono ${trade.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {formatPnL(trade.pnl)}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {closedTrades.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-700/30 flex justify-between items-center text-xs">
                  <span className="text-gray-400">P&L Cumulé</span>
                  <span className={`font-bold font-mono ${totalRealizedPnL >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatPnL(totalRealizedPnL)}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #374151;
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #4b5563;
        }
      `}</style>
    </div>
  )
}
