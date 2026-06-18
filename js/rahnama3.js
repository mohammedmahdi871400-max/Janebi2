async function creatRahnama3() {
  try {
    let res = await fetch("http://localhost:3000/rahnama3");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#rahnama3").innerHTML += `
      <span class="text-[#2e343b] text-[16px] font-bold my-3"
              >${story.span}</span
            >
            <div class="w-full flex flex-col items-start gap-3">
              <div class="w-[180px] h-[55px] shadow-2xl">
                <a
                  href="#"
                  class="w-full h-full flex justify-center items-center gap-2"
                >
                  <i class="fa-brands fa-android text-[#666] text-[13px]"></i>
                  <span class="text-[#666] text-[13px]"
                    >${story.span2}</span
                  >
                </a>
              </div>
              <img
                src=${story.image}
                alt="downloadPic"
                class="w-full h-auto max-w-[333px]"
              />
            </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatRahnama3 };
