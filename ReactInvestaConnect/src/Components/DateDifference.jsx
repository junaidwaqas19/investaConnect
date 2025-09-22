import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

const DateDifferenceDisplay = ({ startDate, endDate }) => {
  const [timeDifference, setTimeDifference] = useState("");

  const calculateTimeDifference = (startDate, endDate) => {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const difference = end - start;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return `${days}D ${hours.toString().padStart(2, '0')}H ${minutes.toString().padStart(2, '0')}M ${seconds.toString().padStart(2, '0')}S`;
  }

  useEffect(() => {
    const updateDifference = () => {
      setTimeDifference(calculateTimeDifference(startDate, endDate));
    };

    const intervalId = setInterval(updateDifference, 1000);
    return () => clearInterval(intervalId);
  }, [startDate, endDate]);

  return (
    <>
      {timeDifference}
   </> 
  );
}
export default DateDifferenceDisplay;