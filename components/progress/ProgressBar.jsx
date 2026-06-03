import React, { useEffect, useState } from 'react';
import { CANCELLED_ORDER, ORDER_STATUSES, ORDER_STATUSES_FOR_CLIENT, REFUNDED, RETURN_INICIATED, RETURNED_ORDER } from '@/constant';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/solid';

const ProgressBar = ({ orderStatus }) => {
  const [progressPercent, setProgressPercent] = useState(0);
  const isCancelled = orderStatus === CANCELLED_ORDER;
  const isReturnInniciated = orderStatus === RETURN_INICIATED
  const isReturned = orderStatus === REFUNDED
  const activeStepIndex = ORDER_STATUSES.indexOf(orderStatus);
  const totalSteps = ORDER_STATUSES_FOR_CLIENT.length;

  useEffect(() => {
    if (isCancelled) return;
    const percent = (activeStepIndex / (totalSteps - 1)) * 100;
    setProgressPercent(percent);
  }, [orderStatus, activeStepIndex, totalSteps, isCancelled]);

  if (isCancelled) {
    return (
      <div className="max-w-3xl mx-auto p-6 bg-black rounded-xl shadow-md text-white">
        <h2 className="text-2xl font-bold mb-6">Order Status</h2>
        <div className="flex flex-col items-center justify-center py-6 bg-red-600/10 rounded-lg">
          <div className="animate-pulse">
            <XMarkIcon className="w-12 h-12 text-red-500" />
          </div>
          <span className="mt-3 text-xl font-semibold text-red-500">
            Order Cancelled
          </span>
        </div>
      </div>
    );
  }
  if (isReturnInniciated) {
    return (
      <div className="max-w-3xl mx-auto p-6 bg-black rounded-xl shadow-md text-white">
        <h2 className="text-2xl font-bold mb-6">Order Status</h2>
        <div className="flex flex-col items-center justify-center py-6 bg-yellow-500/10 rounded-lg">
          <div className="animate-pulse">
            <svg className="w-12 h-12 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l2 2m6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="mt-3 text-xl font-semibold text-yellow-400">
            Return Initiated
          </span>
        </div>
      </div>

    );
  }
  if (isReturned) {
    return (
      <div className="max-w-3xl mx-auto p-6 bg-black rounded-xl shadow-md text-white">
        <h2 className="text-2xl font-bold mb-6">Order Status</h2>
        <div className="flex flex-col items-center justify-center py-6 bg-green-500/10 rounded-lg">
          <div className="animate-pulse">
            <svg className="w-12 h-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="mt-3 text-xl font-semibold text-green-400">
            Returned Successfully
          </span>
        </div>
      </div>

    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-black rounded-xl shadow-md text-white">
      <h2 className="text-2xl font-bold mb-8">Order Progress</h2>

      <div className="relative h-16 sm:h-20">
        {/* Background line */}
        <div className="absolute top-1/2 left-0 w-full h-1.5 bg-white/20 rounded-full -translate-y-1/2">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Steps */}
        <div className="relative flex justify-between items-center z-10">
          {ORDER_STATUSES_FOR_CLIENT.map((label, index) => {
            const isCompleted = index <= activeStepIndex;
            const isActive = index === activeStepIndex;

            return (
              <div
                key={label}
                className="flex flex-col items-center text-center w-14 sm:w-20"
              >
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300
                  ${isCompleted ? 'bg-green-500' : 'bg-white/20'}
                  ${isActive && !isCompleted ? 'ring-4 ring-green-300' : ''}`}
                >
                  {isCompleted ? (
                    <CheckIcon className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-xs font-bold text-white">{index + 1}</span>
                  )}
                </div>
                <div className="text-[10px] h-8 md:h-4 sm:text-xs text-white leading-tight">{label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Status Text */}
      <div className="mt-8 text-center">
        <p className="text-lg font-semibold">Current Status: <span className="text-green-400">{ORDER_STATUSES_FOR_CLIENT[activeStepIndex]}</span></p>
      </div>
    </div>
  );
};

export default ProgressBar;
