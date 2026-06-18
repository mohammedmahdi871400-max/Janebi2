async function creatLogin() {
  try {
    let res = await fetch("http://localhost:3000/login");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#login").innerHTML += `
       <div class="w-[75%] h-[65%] flex justify-between border-r-gray-500">
            <div class="md:w-[50px] h-full text-center">
              <a href="#" class="w-full h-full">
                <i class="${story.iUser} text-[#57595c]"></i
              ></a>
            </div>
            <div class="md:w-[65%] h-full">
              <a href="#" class="w-full h-full">
                <p class="text-[10px] text-[#7e7e7e]">${story.text1}</p>
                <p class="text-[10px] font-bold text-[#333]">
                  ${story.text2}
                </p>
              </a>
            </div>
          </div>
          <div class="md:w-[1px] h-[50%] bg-[#c4c3c3]"></div>
          <div class="md:w-[25%] text-center h-[65%]">
            <a href="#" class="w-full h-full">
              <i class="${story.iCart} text-[#57595c]"></i>
            </a>
          </div>
       `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatLogin };
