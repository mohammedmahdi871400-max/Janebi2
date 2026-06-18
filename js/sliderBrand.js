async function creatSliderBrand() {
  try {
    let res = await fetch("http://localhost:3000/sliderBrand");
    if (res.ok) {
      let data = await res.json();
      data.map((slide) => {
        document.querySelector("#sliderBrand").innerHTML += `
       <div class="swiper-slide">
              <a href="#" class="w-full h-full inline-block rounded-[10px]">
                <img
                  src=${slide.image}
                  alt=""
                  class="w-full h-full rounded-[10px] p-2 object-cover"
                />
              </a>
            </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatSliderBrand };
