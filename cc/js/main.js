
document.addEventListener('DOMContentLoaded', function(){
  // Booking form handler
  const booking = document.getElementById('bookingForm');
  const bkmsg = document.getElementById('bkmsg');
  if(booking){
    booking.addEventListener('submit', function(e){
      e.preventDefault();
      const data = Object.fromEntries(new FormData(booking).entries());
      const saved = JSON.parse(localStorage.getItem('mehandi_requests')||'[]');
      saved.push({type:'booking', data, ts:Date.now()});
      localStorage.setItem('mehandi_requests', JSON.stringify(saved));
      bkmsg.textContent = 'Booking request received. We will contact you soon.';
      booking.reset();
      setTimeout(()=> bkmsg.textContent='',5000);
    });
  }
});
