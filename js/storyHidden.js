async function creatStoryHidden() {
  try {
    let res = await fetch("http://localhost:3000/StoryHidden");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#StoryHidden").innerHTML += `
       <div
          class="hidden md:inline-block w-[75px] h-[75px] rounded-[50%] border justify-evenly mt-2"
        >
          <a href="#" class="inline-blockw-full h-full">
            <img
              src=${story.image}
              alt=""
              class="w-full h-full rounded-[50%] p-0.5"
            />
          </a>
          <span class="text-[#2e343b] flex justify-center pt-1 text-[13px]"
            >${story.text}</span
          >
        </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatStoryHidden };
