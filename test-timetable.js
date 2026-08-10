fetch('http://localhost:4000/api/timetable')
  .then(async res => {
    console.log('Status:', res.status);
    console.log('Body:', await res.text());
  })
  .catch(console.error);
