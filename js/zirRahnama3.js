async function creatZirRahnama3() {
  try {
    let res = await fetch("http://localhost:3000/zirRahnama3");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#zirRahnama3").innerHTML += `
       <div class="w-[14%] mr-2">
          <i
            class="${story.i} text-[#ccc] text-[44px] hover:text-[#007bff] transition-all"
          ></i>
        </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatZirRahnama3 };
