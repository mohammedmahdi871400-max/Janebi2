async function creatSlider1() {
  try {
    let res = await fetch("http://localhost:3000/slider1");
    if (res.ok) {
      let data = await res.json();
      data.map((slide) => {
        document.querySelector("#slider1").innerHTML += `
       <div class="swiper-slide">
            <a href="#" class="w-full h-full inline-block rounded-[10px]">
              <img
                src=${slide.image}
                alt=""
                class="w-full h-full rounded-[10px]"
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
export { creatSlider1 };
