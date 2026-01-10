'use client'

import { useEffect, useRef } from 'react'

interface TradingViewChartProps {
  symbol?: string
  height?: number
}

export default function TradingViewChart({
  symbol = 'BINANCE:USDTBRL',
  height = 500,
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Limpar qualquer widget anterior
    const container = containerRef.current
    container.innerHTML = ''

    // Criar container do widget
    const widgetContainer = document.createElement('div')
    widgetContainer.className = 'tradingview-widget-container__widget'
    container.appendChild(widgetContainer)

    // Criar script do TradingView
    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: symbol,
      interval: 'D',
      timezone: 'America/Sao_Paulo',
      theme: 'light',
      style: '1',
      locale: 'pt_BR',
      enable_publishing: false,
      allow_symbol_change: false,
      calendar: false,
      support_host: 'https://www.tradingview.com',
      height: height,
      width: '100%',
      hide_side_toolbar: true,
      hide_top_toolbar: true,
      withdateranges: false,
      range: '1M',
      save_image: false,
      hide_legend: true,
      hide_volume: true,
      disabled_features: [
        'header_symbol_search',
        'header_settings',
        'header_compare',
        'header_undo_redo',
        'header_screenshot',
        'header_chart_type',
        'header_resolutions',
        'header_saveload',
        'header_fullscreen_button',
        'use_localstorage_for_settings',
        'volume_force_overlay',
        'left_toolbar',
        'control_bar',
        'timeframes_toolbar',
        'edit_buttons_in_legend',
        'context_menus',
        'go_to_date',
        'header_widget',
        'show_logo_on_all_charts',
        'header_widget_dom_node',
        'compare_symbol',
        'display_market_status',
        'remove_library_container_border',
        'charting_library_debug_mode',
        'show_interval_dialog_on_key_press',
        'chart_property_page_background',
        'chart_property_page_scales',
        'chart_property_page_timezone_sessions',
        'chart_property_page_trading',
        'main_series_scale_selection',
        'scales_context_menu',
        'pane_context_menu',
        'scales_legend',
        'chart_crosshair_menu',
        'chart_context_menu',
        'show_chart_property_page',
        'header_chart_type',
        'header_resolutions',
        'header_saveload',
        'header_screenshot',
        'header_widget',
        'header_widget_dom_node',
        'header_symbol_search',
        'header_resolutions',
        'header_saveload',
        'header_screenshot',
        'header_widget',
        'header_widget_dom_node',
        'header_symbol_search',
        'header_settings',
        'header_compare',
        'header_undo_redo',
        'header_screenshot',
        'header_chart_type',
        'header_resolutions',
        'header_saveload',
        'header_fullscreen_button',
        'header_widget',
        'header_widget_dom_node',
        'compare_symbol',
        'display_market_status',
        'remove_library_container_border',
        'charting_library_debug_mode',
        'show_interval_dialog_on_key_press',
        'chart_property_page_background',
        'chart_property_page_scales',
        'chart_property_page_timezone_sessions',
        'chart_property_page_trading',
        'main_series_scale_selection',
        'scales_context_menu',
        'pane_context_menu',
        'scales_legend',
        'chart_crosshair_menu',
        'chart_context_menu',
        'show_chart_property_page',
        'left_toolbar',
        'control_bar',
        'timeframes_toolbar',
        'edit_buttons_in_legend',
        'context_menus',
        'go_to_date',
        'header_widget',
        'header_widget_dom_node',
        'compare_symbol',
        'display_market_status',
        'remove_library_container_border',
        'charting_library_debug_mode',
        'show_interval_dialog_on_key_press',
        'chart_property_page_background',
        'chart_property_page_scales',
        'chart_property_page_timezone_sessions',
        'chart_property_page_trading',
        'main_series_scale_selection',
        'scales_context_menu',
        'pane_context_menu',
        'scales_legend',
        'chart_crosshair_menu',
        'chart_context_menu',
        'show_chart_property_page',
      ],
      enabled_features: [],
      toolbar_bg: '#f1f3f6',
      studies_access: {
        type: 'black',
        tools: [],
      },
      drawings_access: {
        type: 'black',
        tools: [],
      },
    })

    widgetContainer.appendChild(script)

    // Cleanup
    return () => {
      container.innerHTML = ''
    }
  }, [symbol, height])

  return (
    <div className="w-full bg-white rounded-xl shadow-xl overflow-hidden relative">
      <div className="flex items-center gap-2 p-4 border-b border-gray-lighter">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-sm font-medium text-gray">
          {symbol.replace('BINANCE:', '')} • Binance • Ao Vivo
        </span>
      </div>
      <div className="relative" style={{ height: `${height}px` }}>
        <div
          ref={containerRef}
          className="tradingview-widget-container"
          style={{
            height: `${height}px`,
            width: '100%',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        ></div>
        {/* Overlay para bloquear todas as interações */}
        <div
          className="absolute inset-0 z-10"
          style={{
            pointerEvents: 'auto',
            cursor: 'default',
          }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          onClick={(e) => e.preventDefault()}
          onDoubleClick={(e) => e.preventDefault()}
        />
      </div>
      <style jsx global>{`
        .tradingview-widget-container iframe,
        .tradingview-widget-container * {
          pointer-events: none !important;
          user-select: none !important;
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
        }
      `}</style>
      <div className="text-xs text-gray p-2 text-center border-t border-gray-lighter">
        Gráfico fornecido por{' '}
        <a
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-red hover:underline"
        >
          TradingView
        </a>
      </div>
    </div>
  )
}
