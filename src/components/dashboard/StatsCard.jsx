import React from 'react';
import { Card, CardContent } from '../ui/card';
import { motion } from 'framer-motion';

export default function StatsCard({ title, value, icon: Icon, trend, bgGradient }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-slate-600 text-sm font-medium mb-1">{title}</p>
              <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
              <p className="text-xs text-slate-500">{trend}</p>
            </div>
            <div className={`p-3 rounded-xl bg-gradient-to-r ${bgGradient}`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
