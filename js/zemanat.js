async function creatZemanat() {
  try {
    let res = await fetch("http://localhost:3000/zemanat");
    if (res.ok) {
      let data = await res.json();
      data.map((slide) => {
        document.querySelector("#zemanat").innerHTML += `
     <div class="w-[25%] h-full flex justify-center items-center flex-col">
          <img
            src=${slide.image}
            alt="zemanatPic"
            class="w-[47px] h-[47px]"
          />
          <span class="text-[#2e343b] text-[16px] font-medium align-middle py-2"
            >${slide.text1}</span
          >
          <span class="text-[#7e7e7e] text-[12px] font-light align-middle"
            >${slide.text2}</span
          >
        </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatZemanat };
