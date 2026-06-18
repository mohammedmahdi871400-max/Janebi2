async function creatSlider3() {
  try {
    let res = await fetch("http://localhost:3000/slider3");
    if (res.ok) {
      let data = await res.json();
      data.map((slide) => {
        document.querySelector("#slider3").innerHTML += `
       <div class="swiper-slide rounded-[10px] hover:shadow-2xl">
              <div class="">
                <a href="#" class="">
                  <div class="w-[100%] h-[240px] m-auto">
                    <img src=${slide.image} alt="bb" class="" />
                  </div>
                  <span
                    class="inline-block my-4 w-[85%] text-[#2e343b] text-[13px] font-medium"
                    >${slide.text1}</span
                  >
                  <div class="w-[85%] flex m-auto my-3">
                    <span
                      class="w-[25px] h-[20px] bg-[#e8f3fe] text-[#0089ff] text-[12px] font-medium mx-2 flex justify-center items-center rounded-[4px]"
                      >${slide.text2}</span
                    >
                    <span
                      class="text-[#ccc] text-[14px] font-semibold line-through mx-2"
                      >${slide.text3}</span
                    >
                  </div>
                  <div class="w-[85%] flex m-auto my-3">
                    <span
                      class="text-[18px] font-semiboldbold mx-1 flex justify-center items-center"
                      >${slide.text4}</span
                    >
                    <span class="text-[#2e343b] text-[13px] font-light #2e343b"
                      >تومان</span
                    >
                  </div>
                  <div class="w-[88%] flex justify-between m-auto mb-3">
                    <span
                      class="text-[11px] font-semibold bg-[#0089ff] bg-[#e8f3fe] rounded-[4px] p-0.5 text-[#0089ff]"
                      >${slide.text5}</span
                    >
                    <span
                      class="text-[11px] font-semibold bg-[#ffeaeb] text-[#da1e27] rounded-[4px] p-0.5"
                      >${slide.text6}</span
                    >
                  </div>
                </a>
              </div>
            </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatSlider3 };
