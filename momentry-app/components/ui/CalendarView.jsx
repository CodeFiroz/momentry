"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageIcon } from "lucide-react";

const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const scrollContainerRef = useRef(null);
  const lastCardRef = useRef(null);

  // Dummy photo data for each date
  const getPhotosForDate = (date) => {
    const dateKey = date.toDateString();
    const dummyPhotos = {
      [new Date(new Date().setDate(new Date().getDate() - 1)).toDateString()]: {
        images: [
          "/api/placeholder/200/200",
          "/api/placeholder/200/200",
          "/api/placeholder/200/200"
        ],
        count: 3
      },
      [new Date(new Date().setDate(new Date().getDate() - 3)).toDateString()]: {
        images: [
          "/api/placeholder/200/200",
          "/api/placeholder/200/200"
        ],
        count: 2
      },
      [new Date(new Date().setDate(new Date().getDate() - 5)).toDateString()]: {
        images: [
          "/api/placeholder/200/200",
          "/api/placeholder/200/200",
          "/api/placeholder/200/200",
          "/api/placeholder/200/200",
          "/api/placeholder/200/200"
        ],
        count: 5
      },
      [new Date(new Date().setDate(new Date().getDate() - 7)).toDateString()]: {
        images: [
          "/api/placeholder/200/200"
        ],
        count: 1
      },
      [new Date().toDateString()]: {
        images: [
          "/api/placeholder/200/200",
          "/api/placeholder/200/200"
        ],
        count: 2
      }
    };
    
    return dummyPhotos[dateKey] || { images: [], count: 0 };
  };

  // Get dates array (prev 10 days only + current day at the end)
  const getDateRange = () => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Get previous 10 days
    for (let i = 10; i > 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      dates.push(date);
    }
    
    // Add current date at the end
    dates.push(today);
    
    return dates;
  };

  const dates = getDateRange();

  // Auto-scroll to last card (today) on mount
  useEffect(() => {
    if (scrollContainerRef.current && lastCardRef.current) {
      setTimeout(() => {
        lastCardRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }, 100);
    }
  }, []);

  // Format date for display
  const formatDate = (date) => {
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      year: date.getFullYear(),
      full: date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    };
  };

  // Check if date is today
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // Card variants for animations
  const cardVariants = {
    hidden: { opacity: 0, x: -20, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        delay: i * 0.03,
        duration: 0.3,
        ease: "easeOut"
      }
    }),
    hover: {
      y: -8,
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.95
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } }
  };

  // Responsive card size
  const getCardSize = () => {
    return "w-32 sm:w-36 md:w-40 lg:w-44 h-40 sm:h-44 md:h-48 lg:h-52";
  };

  return (
    <div className="w-full min-h-screen bg-theme-bg">
      {/* Header Section - Minimal */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-10 bg-theme-bg/95 backdrop-blur-sm border-b border-gray-100"
      >
        <div className="mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-theme-dark">
                Memories
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
                Last 10 days & today
              </p>
            </div>
                      </div>
        </div>
      </motion.div>

      {/* Horizontal Scrollable Cards Container */}
      <div className="relative">
        {/* Custom Scrollbar Styles */}
        <style jsx>{`
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        <div
          ref={scrollContainerRef}
          className="overflow-x-auto pb-4 pt-4 hide-scrollbar"
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="flex gap-2 sm:gap-3 md:gap-4  min-w-max">
            <AnimatePresence>
              {dates.map((date, idx) => {
                const formatted = formatDate(date);
                const isCurrentDate = isToday(date);
                const photos = getPhotosForDate(date);
                const hasPhotos = photos.count > 0;
                const isLastCard = idx === dates.length - 1;
                
                return (
                  <motion.div
                    key={date.toISOString()}
                    ref={isLastCard ? lastCardRef : null}
                    custom={idx}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    whileTap="tap"
                    onHoverStart={() => setHoveredCard(idx)}
                    onHoverEnd={() => setHoveredCard(null)}
                    onClick={() => setSelectedDate(date)}
                    className={`
                      relative cursor-pointer flex-shrink-0
                      ${getCardSize()}
                      rounded-xl sm:rounded-2xl overflow-hidden
                      transition-all duration-300
                      ${selectedDate?.toDateString() === date.toDateString() 
                        ? 'ring-2 sm:ring-4 ring-theme-accent shadow-xl' 
                        : 'shadow-md hover:shadow-xl'}
                      ${isCurrentDate ? 'ring-1 sm:ring-2 ring-theme-accent ring-offset-1' : ''}
                    `}
                  >
                    {/* Background Image */}
                    {hasPhotos && photos.images[0] ? (
                      <>
                        <motion.div
                          className="absolute inset-0"
                          animate={hoveredCard === idx ? { scale: 1.1 } : { scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <img
                            src={photos.images[0]}
                            alt={`${formatted.full}`}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                      </>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
                    )}
                    
                    {/* Photo Count Badge */}
                    {hasPhotos && photos.count > 0 && (
                      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-full px-1.5 py-0.5 sm:px-2 sm:py-1">
                        <div className="flex items-center gap-0.5 sm:gap-1 text-white text-[10px] sm:text-xs">
                          <ImageIcon size={10} className="sm:w-3 sm:h-3" />
                          <span>{photos.count}</span>
                        </div>
                      </div>
                    )}

                    {/* Date Content - Minimal */}
                    <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3">
                      <div className="text-white">
                        <div className="text-[10px] sm:text-xs font-medium opacity-90">
                          {formatted.day}
                        </div>
                        <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">
                          {formatted.date}
                        </div>
                        <div className="text-[8px] sm:text-[10px] opacity-75">
                          {formatted.month}
                        </div>
                      </div>
                      
                      {/* Today Badge - Minimal */}
                      {isCurrentDate && (
                        <div className="mt-1">
                          <div className="inline-block bg-theme-accent text-white text-[8px] sm:text-[10px] px-1.5 py-0.5 rounded-full">
                            Today
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Hover Overlay - Minimal */}
                    <AnimatePresence>
                      {hoveredCard === idx && hasPhotos && (
                        <motion.div
                          variants={overlayVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center"
                        >
                          <div className="text-center text-white">
                            <ImageIcon size={20} className="sm:w-6 sm:h-6 mx-auto mb-1" />
                            <p className="text-xs sm:text-sm font-semibold">
                              {photos.count}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Gradient fade effects for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-theme-bg to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-theme-bg to-transparent pointer-events-none" />
      </div>

      {/* Selected Date Modal - Bottom Sheet on Mobile */}
      <AnimatePresence>
        {selectedDate && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDate(null)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            
            {/* Modal/Bottom Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white px-4 py-3 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm text-gray-500">Selected Date</h3>
                    <p className="text-base sm:text-lg font-semibold text-theme-accent">
                      {formatDate(selectedDate).full}
                    </p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDate(null)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    ✕
                  </motion.button>
                </div>
              </div>
              
              <div className="p-4">
                {(() => {
                  const selectedPhotos = getPhotosForDate(selectedDate);
                  return (
                    <div>
                      {selectedPhotos.count > 0 ? (
                        <div>
                          <p className="text-sm text-gray-600 mb-3">
                            📸 {selectedPhotos.count} memory{selectedPhotos.count > 1 ? 'ies' : ''}
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                            {selectedPhotos.images.map((img, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                whileHover={{ scale: 1.05 }}
                                className="relative aspect-square rounded-lg overflow-hidden cursor-pointer bg-gray-100"
                              >
                                <img
                                  src={img}
                                  alt={`Memory ${idx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <div className="text-4xl mb-2">📷</div>
                          <p className="text-gray-500 text-sm">
                            No memories on this day yet
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CalendarView;