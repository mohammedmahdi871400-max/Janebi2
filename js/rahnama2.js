async function creatRahnama2() {
  try {
    let res = await fetch("http://localhost:3000/rahnama2");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#rahnama2").innerHTML += `
       <div class="w-full sm:w-1/2 flex flex-col mb-4 lg:mb-0">
            <span class="text-[#2e343b] text-[16px] font-bold">
              ${story.span}
            </span>
            <div class="w-full py-2">
              <a
                href="#"
                class="w-full text-[#474747] text-[14px] font-extralight"
                >${story.text1}</a
              >
            </div>
            <div class="w-full py-2">
              <a
                href="#"
                class="w-full text-[#474747] text-[14px] font-extralight"
                >${story.text2}</a
              >
            </div>
            <div class="w-full py-2">
              <a
                href="#"
                class="w-full text-[#474747] text-[14px] font-extralight"
                >${story.text3}</a
              >
            </div>
            <div class="w-full py-2">
              <a
                href="#"
                class="w-full text-[#474747] text-[14px] font-extralight"
                >${story.text4}</a
              >
            </div>
            <div class="w-full py-2">
              <a
                href="#"
                class="w-full text-[#474747] text-[14px] font-extralight"
                >${story.text5}</a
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
export { creatRahnama2 };
