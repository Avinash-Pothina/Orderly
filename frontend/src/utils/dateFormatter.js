/*export const formatOrderDate = (dateString) => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }
  
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = date.getDate().toString().padStart(2, '0');
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${day} ${month} ${year} ${hours12}:${minutes} ${ampm}`;
};
*/




/*export const formatOrderDate = (dateString) => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }
  
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = date.getDate().toString().padStart(2, '0');
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const minutes = date.getMinutes().toString().padStart(2, '0');
  if(minutes<30 && hours12>5){ 
    if(hours24===18){
      let a=minutes-30;
      let minutesre=(minutes*2)+(a*(-1));
      let hours12re=12;
      return `${day} ${month} ${year} ${hours12re}:${minutesre} ${ampm} 1st`;
    }else{
      let a=minutes-30;
      let minutesre=(minutes*2)+(a*(-1));
      let hours12re=hours12-5;
      return `${day} ${month} ${year} ${hours12re}:${minutesre} ${ampm} 2nd`;
    }
  }
  else if(minutes<30 && hours12<5){ 
    let a=minutes-30;
    let minutesre=(minutes*2)+(a*(-1));
    let b=(hours12-5)*(-1);
    let hours12re=12-b;
    return `${day} ${month} ${year} ${hours12re}:${minutesre} ${ampm} 3rd`;
  }
  else if(minutes>30 && hours12>5){
    if(hours24===0 ){
      let ampmre="PM";
      let dayre=day-1
      let minutesre=(minutes-30).toString().padStart(2, '0');
      let hours12re=hours12-5;
      return `${dayre} ${month} ${year} ${hours12re}:${minutesre} ${ampmre} 4th`;
    }else{
      let minutesre=(minutes-30).toString().padStart(2, '0');
      let hours12re=hours12-5;
      return `${day} ${month} ${year} ${hours12re}:${minutesre} ${ampm} 5th`;
    }
  }
  else if(minutes>30 && hours12<5){
    let minutesre=(minutes-30).toString().padStart(2, '0');;
    let b=(hours12-5)*(-1);
    let hours12re=12-b;
    return `${day} ${month} ${year} ${hours12re}:${minutesre} ${ampm} 6th`;
  }
  else{
    let minutesre=(minutes-30).toString().padStart(2, '0');
    let hours12re=12;
    return `${day} ${month} ${year} ${hours12re}:${minutesre} ${ampm} 7th`;
  }
};*/






/*
export const formatOrderDate = (dateString) => {
  const date = new Date(dateString); // ✅ no extra "Z"

  if (isNaN(date.getTime())) {
    return "Invalid Date";
  }

  // Convert to IST (India Standard Time)
  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata", // ✅ ensures IST
  };

  return new Intl.DateTimeFormat("en-GB", options).format(date) + " IST";
};
*/





export const formatOrderDate = (dateString) => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "Invalid Date";
  }

  // Subtract 5 hours 30 minutes to convert given UTC+5:30 ahead time → IST
  date.setMinutes(date.getMinutes() - 330);

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const day = date.getDate().toString().padStart(2, "0");
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const ampm = hours24 >= 12 ? "PM" : "AM";
  const minutes = date.getMinutes().toString().padStart(2, "0");

  return `${day} ${month} ${year} ${hours12}:${minutes} ${ampm}`;
};
