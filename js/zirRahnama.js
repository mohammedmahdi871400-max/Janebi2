async function creatZirRahnama() {
  try {
    let res = await fetch("http://localhost:3000/zirRahnama");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#zirRahnama").innerHTML += `
      <span class="text-[#2e343b] text-[16px] font-light pb-5"
          >${story.span1}</span
        >
        <div class="w-full flex flex-col sm:flex-row">
          <div class="w-full sm:w-[50%] mb-2 sm:mb-0">
            <i
              class="fa-solid fa-phone text-[#0089ff] font-light text-[20px]"
            ></i>
            <span class="text-[#333] font-light text-[16px]">${story.span2}</span>
          </div>

          <div class="w-full sm:w-[50%]">
            <i
              class="fa-solid fa-envelope text-[#0089ff] font-light text-[20px]"
            ></i>
            <span class="text-[#333] font-light text-[16px]"
              >${story.span3}</span
            >
          </div>
        </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatZirRahnama };
