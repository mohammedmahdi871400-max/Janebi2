async function creatSliderVlogs() {
  try {
    let res = await fetch("http://localhost:3000/sliderVlogs");
    if (res.ok) {
      let data = await res.json();
      data.map((slide) => {
        document.querySelector("#sliderVlogs").innerHTML += `
      <div
              class="swiper-slide rounded-[10px] hover:shadow-2xl flex flex-col justify-around items-center"
            >
              <a href="#" class="inline-block w-[99%] h-[209px]">
                <div class="w-full h-full">
                  <img
                    src=${slide.image}
                    alt="Vlogs"
                    class="w-full h-full rounded-[5px]"
                  />
                </div>
              </a>
              <a
                href="#"
                class="inline-blocks w-[324px] text-[14px] text-[#7e7e7e]"
                >${slide.text}</a
              >
            </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatSliderVlogs };
