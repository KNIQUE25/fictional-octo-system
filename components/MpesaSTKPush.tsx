import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Check, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface MpesaSTKPushProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber: string;
  amount: number;
  merchantName?: string;
  onSuccess: () => void;
  onError: () => void;
}

export const MpesaSTKPush: React.FC<MpesaSTKPushProps> = ({
  isOpen,
  onClose,
  phoneNumber,
  amount,
  merchantName = "Parrot Fashion",
  onSuccess,
  onError
}) => {
  const [pin, setPin] = useState('');
  const [stage, setStage] = useState<'prompt' | 'processing' | 'success' | 'error'>('prompt');
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (isOpen && stage === 'prompt') {
      setPin('');
      setCountdown(60);
      
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setStage('error');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isOpen, stage]);

  const handleSubmitPin = async () => {
    if (pin.length !== 4) return;

    setStage('processing');

    // Simulate M-Pesa processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 85% success rate for demo
    const success = Math.random() > 0.15;

    if (success) {
      setStage('success');
      setTimeout(() => {
        onSuccess();
        handleClose();
      }, 2000);
    } else {
      setStage('error');
      setTimeout(() => {
        onError();
      }, 1500);
    }
  };

  const handleClose = () => {
    setPin('');
    setStage('prompt');
    setCountdown(60);
    onClose();
  };

  const handlePinInput = (value: string) => {
    if (/^\d*$/.test(value) && value.length <= 4) {
      setPin(value);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={stage === 'prompt' ? handleClose : undefined}
      />

      {/* Phone Frame */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="relative z-10"
      >
        {/* iPhone-style Phone Mockup */}
        <div className="relative w-[340px] h-[680px] bg-black rounded-[45px] shadow-2xl p-3">
          {/* Screen Content */}
          <div className="w-full h-full bg-white rounded-[38px] overflow-hidden flex flex-col">
            {/* Status Bar */}
            <div className="bg-green-600 text-white px-4 py-3 flex items-center justify-between text-xs">
              <span>9:41 AM</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-3 border border-white rounded-sm" />
                <div className="w-1 h-2 bg-white rounded-sm" />
              </div>
            </div>

            {/* M-Pesa Header */}
            <div className="bg-green-600 text-white px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">M</span>
                </div>
                <div>
                  <div className="font-semibold">M-PESA</div>
                  <div className="text-xs opacity-90">Safaricom</div>
                </div>
              </div>
              {stage === 'prompt' && (
                <button onClick={handleClose} className="text-white">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-gray-50 overflow-y-auto">
              <AnimatePresence mode="wait">
                {stage === 'prompt' && (
                  <motion.div
                    key="prompt"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-6"
                  >
                    {/* Transaction Details */}
                    <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
                      <div className="text-center pb-3 border-b">
                        <div className="text-sm text-gray-600 mb-1">Pay Merchant</div>
                        <div className="text-2xl font-bold text-gray-900">
                          KSh {amount.toLocaleString()}
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Merchant</span>
                          <span className="font-medium text-gray-900">{merchantName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Account</span>
                          <span className="font-medium text-gray-900">Store Payment</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">From</span>
                          <span className="font-medium text-gray-900">{phoneNumber}</span>
                        </div>
                      </div>
                    </div>

                    {/* PIN Input */}
                    <div className="bg-white rounded-lg p-5 shadow-sm">
                      <div className="flex items-center gap-2 mb-4">
                        <Lock className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">Enter M-PESA PIN</span>
                      </div>
                      
                      <div className="relative">
                        <Input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={pin}
                          onChange={(e) => handlePinInput(e.target.value)}
                          placeholder="••••"
                          className="text-center text-2xl tracking-[1em] font-bold"
                          autoFocus
                        />
                      </div>

                      {/* PIN Dots Display */}
                      <div className="flex justify-center gap-3 mt-4">
                        {[0, 1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              i < pin.length ? 'bg-green-600' : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Countdown Timer */}
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-2">Time remaining</div>
                      <div className={`text-2xl font-bold ${countdown < 20 ? 'text-red-500' : 'text-green-600'}`}>
                        {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSubmitPin}
                      disabled={pin.length !== 4}
                      className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-transform"
                    >
                      Confirm Payment
                    </button>

                    {/* Cancel Button */}
                    <button
                      onClick={handleClose}
                      className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-lg font-semibold active:scale-95 transition-transform"
                    >
                      Cancel
                    </button>
                  </motion.div>
                )}

                {stage === 'processing' && (
                  <motion.div
                    key="processing"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center h-full p-6"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full mb-6"
                    />
                    <div className="text-xl font-semibold text-gray-900 mb-2">Processing Payment</div>
                    <div className="text-sm text-gray-600 text-center">
                      Please wait while we confirm your transaction...
                    </div>
                  </motion.div>
                )}

                {stage === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center h-full p-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"
                    >
                      <Check className="w-12 h-12 text-green-600" />
                    </motion.div>
                    <div className="text-xl font-semibold text-gray-900 mb-2">Payment Successful!</div>
                    <div className="text-sm text-gray-600 text-center mb-4">
                      KSh {amount.toLocaleString()} has been deducted
                    </div>
                    <div className="bg-green-50 text-green-800 px-4 py-2 rounded-lg text-sm">
                      Transaction ID: MPE{Date.now().toString().slice(-8)}
                    </div>
                  </motion.div>
                )}

                {stage === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center h-full p-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                      className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6"
                    >
                      <AlertCircle className="w-12 h-12 text-red-600" />
                    </motion.div>
                    <div className="text-xl font-semibold text-gray-900 mb-2">Payment Failed</div>
                    <div className="text-sm text-gray-600 text-center mb-6">
                      {countdown === 0 
                        ? 'Transaction timeout. Please try again.'
                        : 'Wrong PIN or insufficient funds. Please try again.'
                      }
                    </div>
                    <button
                      onClick={handleClose}
                      className="w-full max-w-xs bg-red-600 text-white py-4 rounded-lg font-semibold active:scale-95 transition-transform"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Home Indicator (iPhone style) */}
            <div className="bg-white py-2 flex justify-center">
              <div className="w-32 h-1 bg-gray-900 rounded-full" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
