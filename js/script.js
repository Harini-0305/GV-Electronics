// google reviews

let index = 0;

function moveSlide(step) {
  const slider = document.getElementById("slider");
  const cards = slider.children;
  const cardWidth = cards[0].offsetWidth + 30;
  const maxIndex = cards.length - 1;

  index = index + step;

  if (index < 0) {
    index = maxIndex;
  } 
  if (index > maxIndex) {
    index = 0;
  }

 slider.style.transform = `translateX(-${index * cardWidth}px)`;
}

function toggleReadMore(el) {
  const text = el.previousElementSibling;

  const shortText = text.getAttribute("data-short");
  const fullText = text.getAttribute("data-full");

  if (el.innerText === "Read more") {
    text.innerText = fullText;
    el.innerText = "Read less";
  } else {
    text.innerText = shortText;
    el.innerText = "Read more";
  }
}
let startX = 0;
let endX = 0;

const wrapper = document.querySelector(".review-wrapper");

wrapper.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

wrapper.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) {
    moveSlide(1); // swipe left → next
  } 
  else if (endX - startX > 50) {
    moveSlide(-1); // swipe right → prev
  }
});


// sliding images

 window.addEventListener("load", function () {

  const slides = document.querySelectorAll(".gv-slide");
  let index = 0;

  console.log("GV Slides:", slides.length);

  if (slides.length < 2) return;

  setInterval(() => {
    slides[index].classList.remove("gv-active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("gv-active");
  }, 2000); // every 2 seconds

});

//  script for time audio service 
const buttons = document.querySelectorAll(".learn-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const moreText = btn.previousElementSibling;

      if (moreText.style.display === "block") {
        moreText.style.display = "none";
        btn.innerText = "Learn More";
      } else {
        moreText.style.display = "block";
        btn.innerText = "Show Less";
      }
    });
  });

  // EMAIL CONFIGURATION
// ============================================
// CONTACT FORM HANDLER - ADD THIS AT THE BOTTOM OF YOUR script.js
// ============================================
// ============================================
// TV REPAIR BOOKING FORM HANDLER
// // ============================================

// document.addEventListener('DOMContentLoaded', () => {
//   console.log('JS Loaded ✅');

//   const submitBtn = document.querySelector('.submit-btn');
//   const form = document.querySelector('.form-card');

//   console.log('Button:', submitBtn);
//   console.log('Form:', form);

//   if (!submitBtn || !form) {
//     console.error('❌ Button or Form not found');
//     return;
//   }

//   submitBtn.addEventListener('click', async () => {
//     console.log('Book Now clicked ✅');

//     const inputs = form.querySelectorAll('input');
//     const select = form.querySelector('select');

//     const name = inputs[0].value.trim();
//     const phone = inputs[1].value.trim();
//     const brand = inputs[2].value.trim();
//     const area = inputs[3].value.trim();
//     const tvType = select.value;

//     if (!name || !phone || !brand || !area || !tvType) {
//       alert('Please fill all fields');
//       return;
//     }

//     submitBtn.textContent = 'Booking...';
//     submitBtn.disabled = true;

//     try {
//       const res = await fetch('http://localhost:3000/api/contact', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           name,
//           phone,
//           tvType,
//           brand,
//           area
//         })
//       });

//       const data = await res.json();

//       if (data.success) {
//         alert('✅ Booking successful!');
//         inputs.forEach(i => i.value = '');
//         select.value = '';
//       } else {
//         alert('❌ Failed to book');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('⚠️ Server error');
//     } finally {
//       submitBtn.textContent = 'Book Now';
//       submitBtn.disabled = false;
//     }
//   });
// });
// Brand we cater
  const brandsTrack = document.getElementById("brandsTrack");
  const totalBrands = 40; // change if needed

  // Load brand images
  for (let i = 1; i <= totalBrands; i++) {
    const img = document.createElement("img");
    img.src = "images/brand" + i + ".jpg"; // update path if needed
    img.alt = "Brand " + i;
    brandsTrack.appendChild(img);
  }

  // Duplicate for smooth infinite loop
  for (let i = 1; i <= totalBrands; i++) {
    const img = document.createElement("img");
    img.src = "images/brand" + i + ".jpg";
    img.alt = "Brand " + i;
    brandsTrack.appendChild(img);
  }
  const tvBrandsTrack = document.getElementById("tvBrandsTrack");
  const totalTvBrands = 9;

  // Load brand logos
  for (let i = 1; i <= totalTvBrands; i++) {
    const img = document.createElement("img");
    img.src = "images/tv-brand" + i + ".png";
    img.alt = "TV Brand " + i;
    tvBrandsTrack.appendChild(img);
  }

  // Duplicate for smooth infinite scroll
  for (let i = 1; i <= totalTvBrands; i++) {
    const img = document.createElement("img");
    img.src = "images/tv-brand" + i + ".png";
    img.alt = "TV Brand " + i;
    tvBrandsTrack.appendChild(img);
  }
  const heroSlides = document.querySelectorAll(".hero-slide");
  let heroIndex = 0;

  setInterval(() => {
    heroSlides[heroIndex].classList.remove("active");
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add("active");
  }, 4000);






