/////////////////////////////////////// شماره کارت //////////////////////////////////////////////////
const TextNumber = document.querySelector(".xxx>h3")
const allinput = document.querySelectorAll(".allinput>input")
const org = document.querySelector(".allinput")
//////////تاریخ////////////
const dateInputs = document.querySelectorAll(".date-inputs > input");
const dateOrg = document.querySelector(".date-inputs");
////////////////cvv2/////////////////
const cvvInput = document.querySelector(".cvv-input");
const cvvDisplay = document.querySelector("#card-cvv-display");

//////////رمز دوم //////////
const otpInput = document.querySelector(".otp-input");
const requestBtn = document.querySelector(".request-btn");
const otpToast = document.querySelector("#otp-toast");
const otpCodeDisplay = document.querySelector("#otp-code");
const progressBar = document.querySelector("#otp-progress-bar");

//////////کد امینت //////////
const captchaDisplay = document.querySelector("#captcha-display");
const captchaInput = document.querySelector("#captcha-input");

///////دکمه پرداخت ////////
const payBtn = document.querySelector("#pay-btn");
const btnText = document.querySelector("#btn-text");
const loadingSpinner = document.querySelector("#loading-spinner");

////////////////////////// شروع ///////////////////////
console.log(org.children[0]);

allinput.forEach((val, index) => {


    val.addEventListener("input", (e) => {

        let arr = []

        arr.push(org.children[0].value)
        arr.push(org.children[1].value)
        arr.push(org.children[2].value)
        arr.push(org.children[3].value)

        TextNumber.textContent = arr.join(" ")


        let i = e.target.value

        if (i.length == 4) {

            if (index < 3) {
                val.nextElementSibling.focus()
            }

            val.style.border = "1px solid green"


        } else {
            val.style.border = "1px solid red"

        }


    })

})


/////////////////////////////////////////////////////// تاریخ ////////////////////////////////////////////


/////میخوام دقیقا همون تاریخ که هست زده بشه و درست باشع/////
const correctDate = "08/08";

dateInputs.forEach((val, index) => {
    val.addEventListener("input", (e) => {
        let i = e.target.value;


        /////بره اینپوت بعدی وقتی 2 رقم زد /////
        if (i.length == 2 && index < 1) {
            val.nextElementSibling.focus();
        }

        ////// گرفتن سال و ماه که میزنن /////
        let month = dateOrg.children[0].value || "";
        let year = dateOrg.children[1].value || "";
        let userInput = `${month}/${year}`;

        ///// چک کذئن اینکه تاریخ زده شده با تاریخ روی کارت درسته یا ن/////////
        if (userInput === correctDate) {

            dateOrg.children[0].style.border = "1px solid green";
            dateOrg.children[1].style.border = "1px solid green";

        } else {

            dateOrg.children[0].style.border = "1px solid red";
            dateOrg.children[1].style.border = "1px solid red";

        }
    });
});

///////////////////////////////////////////////////// cvv2///////////////////////////////////////////////


cvvInput.addEventListener("input", (e) => {
    let val = e.target.value;

    ////// نشون دادن روی کارت به شکل . که مشخص نباشه //////
    if (cvvDisplay) {
        if (val.length > 0) {
            ///////  به تعداد عدد هایی که نوشتیم . میزاره /////
            cvvDisplay.textContent = "•".repeat(val.length);
        } else {
            ///// اگه خالی بوئ همون خط هاای که گذاشتیم میمونه ////
            cvvDisplay.textContent = "----";
        }
    }

    ///// درست یا علظ بودن رو چک میمنه و border میده ////
    if (val.length === 4) {
        cvvInput.style.border = "1px solid green";
    } else {
        cvvInput.style.border = "1px solid red";
    }
});
//////////////////////////////////////////////////////رمز دوم/////////////////////////////////////////////////



let generatedOtp = "";

////کلیک روی دکمه رمز ////
requestBtn.addEventListener("click", () => {
    /////رمز رندوم بساز ////
    generatedOtp = Math.floor(10000 + Math.random() * 90000).toString();
    otpCodeDisplay.textContent = generatedOtp;
    /// اینپوت رمز رو خالی کن ///
    otpInput.value = "";
    otpInput.style.border = "1px solid #d1d5db";

    ///// اوردن بکس رمز روی صفحه /////
    otpToast.classList.remove("translate-x-96", "opacity-0");


    progressBar.style.transition = "none"; //// انیمشین عرض نوار زمان خاموش باشه ///
    progressBar.style.width = "100%"; //// نوار زمان رو پر کن ////

    /// با تاخییر خیلی کم ترنزیشن نوار زمتن برای پر شدن و شروع انیمیشن ///

    setTimeout(() => {
        progressBar.style.transition = "width 10s linear";
        progressBar.style.width = "0%";
    }, 50);


    //// اگه بعد 10 ثانیه نزد بگه منقضی شد ///
    setTimeout(() => {
        generatedOtp = "";
        otpCodeDisplay.textContent = "منقضی شد!";

        /// رفتن و محو شدن تکست و کارت ///
        setTimeout(() => {
            otpToast.classList.add("translate-x-96", "opacity-0");
        }, 1500);
    }, 10000);
});

////نوشتن کد داخل انپوت و چک کردن اینکه درسته یا ن ///

otpInput.addEventListener("input", (e) => {
    let userInput = e.target.value;

    if (userInput === generatedOtp && generatedOtp !== "") {
        otpInput.style.border = "1px solid green";

        /// محو بشه باکس کل ///
        setTimeout(() => {
            otpToast.classList.add("translate-x-96", "opacity-0");
        }, 500);

    } else {
        otpInput.style.border = "1px solid red";
    }
});
////////////////////////////////////////////////// رمز امنیتی/////////////////////////////////////////

//// و تبیدل به رشته ساخت عدد رندوم 4 تایی //
let randomCaptcha = Math.floor(1000 + Math.random() * 9000).toString();

captchaDisplay.textContent = randomCaptcha;

/////گرفتن مقدار که وارد میشه ////
captchaInput.addEventListener("input", (e) => {

    let userInput = e.target.value;

    //// اگه درست یا غلظ بود border بیوفته /////

    if (userInput === randomCaptcha) {
        captchaInput.style.border = "1px solid green";
    } else {
        captchaInput.style.border = "1px solid red";
    }
});

////////////////////////////////////////////////// پرداخت کرددن /////////////////////////////////////////

/////نگه داشتن دکمه پرداخت ////
if (payBtn) {
    payBtn.addEventListener("click", (e) => {
        e.preventDefault();///// فرم ارسال نشه ////

        //// چرخیدن دکمه و ایکون 3 ثانیه ///
        if (btnText && loadingSpinner) {
            btnText.textContent = "در حال پردازش...";
            loadingSpinner.classList.remove("hidden");
            payBtn.disabled = true; // غیر فعال کردن دکمه //
        }

        setTimeout(() => {
            //// متن دکمه و ایکون //
            if (btnText && loadingSpinner) {
                loadingSpinner.classList.add("hidden"); /// لودینگ مخفی بشه ///
                btnText.textContent = "پرداخت امن ۲,۴۵۰,۰۰۰ تومان"; /// برگشت به حالت قبل ////
                payBtn.disabled = false; //// فعال کردن دکمه ///
            }

            /// اگه اینپوت شماره ارت ها خالی بود قرمز کن ////
            let isCardError = false;
            allinput.forEach(input => {
                if (input.value.trim() === "" || input.style.border !== "1px solid green") {
                    input.style.border = "1px solid red";
                    isCardError = true;
                }
            });

            ///// اگه تاریخ خالی بود قرمز کن ///
            let isDateError = false;
            dateInputs.forEach(input => {
                if (input.value.trim() === "" || input.style.border !== "1px solid green") {
                    input.style.border = "1px solid red";
                    isDateError = true;
                }
            });

            //// اگخ cvvv2  خاللی بود قزمز کن ///
            let isCvvError = !cvvInput || cvvInput.value.trim() === "" || cvvInput.style.border !== "1px solid green";
            if (isCvvError && cvvInput) {
                cvvInput.style.border = "1px solid red";
            }

            //// رمز پویا اگه خالی بود قرمز کن /////
            let isOtpError = !otpInput || otpInput.value.trim() === "" || otpInput.style.border !== "1px solid green";
            if (isOtpError && otpInput) {
                otpInput.style.border = "1px solid red";
            }

            ///// کد امنیتی اگه خالی بود قرمز کن ///
            let isCaptchaError = !captchaInput || captchaInput.value.trim() === "" || captchaInput.style.border !== "1px solid green";
            if (isCaptchaError && captchaInput) {
                captchaInput.style.border = "1px solid red";
            }

            ////// اگه هر کدوم درست نبود پیام خطا بده ////
            if (isCardError || isDateError || isCvvError || isOtpError || isCaptchaError) {
                otpToast.classList.remove("translate-x-96", "opacity-0");
                otpToast.innerHTML = `
                    <div class="text-xs font-bold text-red-600 mb-1">⚠️ خطا در اطلاعات</div>
                    <div class="text-[11px] text-gray-700">لطفاً همه فیلدها را به طور صحیح پر کنید.</div>
                `;
                setTimeout(() => {
                    otpToast.classList.add("translate-x-96", "opacity-0");
                }, 4000);
                return;
            }
            /////اگه همشون درست بودن /////
            let trackingCode = Math.floor(10000000 + Math.random() * 90000000);
            otpToast.classList.remove("translate-x-96", "opacity-0");
            otpToast.innerHTML = `
                <div class="text-xs font-bold text-green-600 mb-1">✅ موفقیت‌آمیز</div>
                <div class="text-[11px] text-gray-700">پرداخت انجام شد. کد پیگیری: ${trackingCode}</div>
            `;
            setTimeout(() => {
                otpToast.classList.add("translate-x-96", "opacity-0");
            }, 5000);

        }, 3000);
    });
}