import React, { useRef, useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, Area, ComposedChart 
} from 'recharts';
import { Download, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const DailyGraph = ({ data }) => {
  const chartRef = useRef(null);
  const [visibility, setVisibility] = useState({
    green: true,
    orange: true,
    blue: true,
  });

  const exportPDF = async () => {
    if (!chartRef.current) return;
    
    const canvas = await html2canvas(chartRef.current, {
      scale: 2,
      backgroundColor: '#ffffff',
      logging: false
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save('daily-graph.pdf');
  };

  const toggleVisibility = (dataKey) => {
    setVisibility(prev => ({ ...prev, [dataKey]: !prev[dataKey] }));
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 min-w-[150px]">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
          <div className="space-y-1.5">
            {payload.map((p, i) => (
              <div key={i} className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-sm font-semibold text-slate-600 capitalize">{p.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-800">{p.value}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Daily Activity Graph</h2>
          <p className="text-sm text-slate-500">24-hour performance overview</p>
        </div>
        <button 
          onClick={exportPDF}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95 text-sm"
        >
          <FileText className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      <div ref={chartRef} className="h-[400px] w-full pt-4 pr-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="hour" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis yAxisId="left" hide />
            <YAxis yAxisId="right" hide />
            <YAxis yAxisId="blue" hide />
            
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#f1f5f9', strokeWidth: 2 }} />
            
            {visibility.green && (
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="green" 
                name="Green"
                stroke="#22c55e" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorGreen)" 
                dot={{ r: 4, fill: '#fff', stroke: '#22c55e', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#22c55e', stroke: '#fff', strokeWidth: 2 }}
              />
            )}
            
            {visibility.orange && (
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="orange" 
                name="Orange"
                stroke="#f59e0b" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#fff', stroke: '#f59e0b', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#f59e0b', stroke: '#fff', strokeWidth: 2 }}
              />
            )}

            {visibility.blue && (
              <Line 
                yAxisId="blue"
                type="monotone" 
                dataKey="blue" 
                name="Blue"
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#fff', stroke: '#3b82f6', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-8 border-t border-slate-50 pt-6">
        {[
          { key: 'green', label: 'Green Line (0 to 100)', color: '#22c55e' },
          { key: 'orange', label: 'Orange Line (-100 to 100)', color: '#f59e0b' },
          { key: 'blue', label: 'Blue Line (0 to 10)', color: '#3b82f6' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => toggleVisibility(item.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              visibility[item.key] ? 'bg-slate-50 opacity-100 shadow-sm' : 'opacity-40 grayscale'
            }`}
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs font-bold text-slate-600">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DailyGraph;
