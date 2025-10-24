
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Card from './Card';
import { ChartIcon } from './icons/ChartIcon';

interface ChartData {
  time: string;
  price: number;
}

const generateInitialData = (): ChartData[] => {
  const data: ChartData[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 1000);
    data.push({
      time: time.toLocaleTimeString(),
      price: 120000 + Math.random() * 500 - 250,
    });
  }
  return data;
};

const TradingChart: React.FC = () => {
  const [data, setData] = useState<ChartData[]>(generateInitialData());
  const [currentPrice, setCurrentPrice] = useState<number>(data[data.length - 1].price);
  const [priceChange, setPriceChange] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prevData => {
        const now = new Date();
        const lastPrice = prevData.length > 0 ? prevData[prevData.length - 1].price : 120000;
        const newPrice = lastPrice + Math.random() * 200 - 100;
        
        setCurrentPrice(newPrice);
        setPriceChange(newPrice - lastPrice);

        const newData = [...prevData.slice(1), {
          time: now.toLocaleTimeString(),
          price: newPrice,
        }];
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const priceColor = priceChange >= 0 ? 'text-green-400' : 'text-red-400';
  const priceDirection = priceChange >= 0 ? '▲' : '▼';

  return (
    <Card title="WIN$ Indice Dólar (Simulado em Tempo Real)" icon={<ChartIcon />}>
      <div className="h-96 w-full">
        <div className="flex items-center space-x-4 mb-4">
            <h3 className="text-3xl font-bold">{currentPrice.toFixed(2)}</h3>
            <div className={`flex items-center text-lg font-semibold ${priceColor}`}>
                <span>{priceDirection}</span>
                <span>{Math.abs(priceChange).toFixed(2)}</span>
            </div>
        </div>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis dataKey="time" stroke="#a0aec0" />
            <YAxis domain={['dataMin - 200', 'dataMax + 200']} stroke="#a0aec0" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#2d3748',
                borderColor: '#4a5568',
                color: '#e2e8f0'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="price" 
              name="Preço" 
              stroke="#00B4D8" 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default TradingChart;
