let apiKey = "955f27efc9c4417e8cb164315250910"
let url = "https://api.weatherapi.com/v1/current.json?key=955f27efc9c4417e8cb164315250910&q=Chengdu";

const outputParagraph = document.getElementById("output");

fetch(url)
  .then(response=>{
    return response.json()
  })
  .then(data => {
      console.log(JSON.stringify(data,null,2));
      console.log(data.current.condition.text);
      console.log(data.current.wind_mph);
      outputParagraph.textContent = data.current.condition.text;
  })



