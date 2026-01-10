'use client'

import CryptoCard from './CryptoCard'

const cryptos = [
  {
    coinId: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    iconEmoji: '🪙',
  },
  {
    coinId: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    icon: '/assets/Etherum-logo.png',
  },
  {
    coinId: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    icon: '/assets/Solana-coin.png',
  },
  {
    coinId: 'binancecoin',
    symbol: 'BNB',
    name: 'BNB',
    icon: '/assets/Bnb-coin.png',
  },
  {
    coinId: 'tether',
    symbol: 'USDT',
    name: 'Tether',
    icon: '/assets/Thether-coin.png',
  },
  {
    coinId: 'usd-coin',
    symbol: 'USDC',
    name: 'USD Coin',
    icon: '/assets/Usd-Coin.png',
  },
]

export default function CryptoCarousel() {
  return (
    <div className="w-full overflow-hidden py-8">
      <div className="flex gap-4 animate-scroll">
        {/* Duplicate items for seamless loop */}
        {[...cryptos, ...cryptos].map((crypto, index) => (
          <CryptoCard
            key={`${crypto.coinId}-${index}`}
            coinId={crypto.coinId}
            symbol={crypto.symbol}
            name={crypto.name}
            icon={crypto.icon}
            iconEmoji={crypto.iconEmoji}
          />
        ))}
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
