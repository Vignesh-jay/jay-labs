function showToast(message){

    const toast =
    document.getElementById(
    "toast"
    );

    toast.textContent =
    message;

    toast.classList.add(
    "show"
    );

    setTimeout(()=>{

        toast.classList.remove(
        "show"
        );

    },2000);

}

let gradientCount =
Number(
localStorage.getItem(
"gradientCount"
)
) || 0;

let favorites =
JSON.parse(
localStorage.getItem(
"jayLabsFavorites"
)
) || [];

let history =
JSON.parse(
localStorage.getItem(
"jayLabsHistory"
)
) || [];

const color1 =
document.getElementById("color1");

const color2 =
document.getElementById("color2");

const direction =
document.getElementById("direction");

const preview =
document.getElementById("gradient-preview");

const cssOutput =
document.getElementById("gradient-css");

const blurSlider =
document.getElementById(
"glass-blur"
);

const opacitySlider =
document.getElementById(
"glass-opacity"
);

const radiusSlider =
document.getElementById(
"glass-radius"
);

const glassCard =
document.querySelector(
".glass-preview-card"
);

const glassCSS =
document.getElementById(
"glass-css"
);

function updateGradient(){

const css = `
background:
linear-gradient(
${direction.value},
${color1.value},
${color2.value}
);
`;

preview.style.background =
`linear-gradient(
${direction.value},
${color1.value},
${color2.value}
)`;

cssOutput.value = css;

clearTimeout(
window.historyTimer
);

window.historyTimer =
setTimeout(
saveHistory,
1000
);

const counter =
document.getElementById(
"gradient-count"
);

if(counter){

    counter.innerText =
    `${gradientCount} Gradients Created`;

}

}

function incrementGradientCount(){

    gradientCount++;

    localStorage.setItem(
        "gradientCount",
        gradientCount
    );

    const counter =
    document.getElementById(
        "gradient-count"
    );

    if(counter){

        counter.innerText =
        `${gradientCount} Gradients Created`;

    }

}

function renderFavorites(){

    const container =
    document.getElementById(
    "favorites-container"
    );

    container.innerHTML = "";

    if(favorites.length === 0){

        container.innerHTML = `
            <p class="empty-state">
                No saved gradients yet.
            </p>
        `;

        return;
    }

    favorites.forEach(
    (gradient,index)=>{

            const div =
            document.createElement(
            "div"
            );

            div.className =
            "favorite-item";

            div.style.background =
            `linear-gradient(
            ${gradient.direction},
            ${gradient.color1},
            ${gradient.color2}
            )`;

            const deleteBtn =
            document.createElement("button");

            deleteBtn.className =
            "delete-favorite";

            deleteBtn.innerHTML = "×";

            div.addEventListener(
                "click",
                ()=>{

                    color1.value =
                    gradient.color1;

                    color2.value =
                    gradient.color2;

                    direction.value =
                    gradient.direction;

                    updateGradient();

                }
            );

            deleteBtn.addEventListener(
                "click",
                (e)=>{

                e.stopPropagation();

                favorites.splice(index,1);

                localStorage.setItem(
                "jayLabsFavorites",
                JSON.stringify(favorites)
                );

                renderFavorites();

                });


            div.appendChild(deleteBtn);
            container.appendChild(
            div
            );

        }
    );

}

function saveHistory(){

    if(
        history.length > 0 &&
        history[0].color1 === color1.value &&
        history[0].color2 === color2.value &&
        history[0].direction === direction.value
    ){
        return;
    }

    history.unshift({

        color1: color1.value,
        color2: color2.value,
        direction: direction.value

    });

    history = history.slice(0,10);

    localStorage.setItem(
        "jayLabsHistory",
        JSON.stringify(history)
    );

    renderHistory();
}

function renderHistory(){

const container =
document.getElementById(
"history-container"
);

container.innerHTML = "";

if(history.length === 0){

    container.innerHTML = `
        <p class="empty-state">
            No Recent gradients yet.
        </p>
    `;

    return;
}

history.forEach(
gradient=>{

const div =
document.createElement("div");

div.className =
"favorite-item";

div.style.background =
`linear-gradient(
${gradient.direction},
${gradient.color1},
${gradient.color2}
)`;

div.addEventListener(
"click",
()=>{

color1.value =
gradient.color1;

color2.value =
gradient.color2;

direction.value =
gradient.direction;

updateGradient();

});

container.appendChild(div);

});

}

function updateGlass(){

const blur =
blurSlider.value;

const opacity =
opacitySlider.value;

const radius =
radiusSlider.value;

glassCard.style.backdropFilter =
`blur(${blur}px)`;

glassCard.style.background =
`rgba(255,255,255,${
opacity/100
})`;

glassCard.style.borderRadius =
`${radius}px`;

const css =

`backdrop-filter: blur(${blur}px);

background: rgba(
255,
255,
255,
${opacity/100}
);

border-radius: ${radius}px;

border: 1px solid rgba(
255,
255,
255,
0.15
);`;

glassCSS.value = css;
}

if(blurSlider){

    blurSlider.addEventListener(
        "input",
        updateGlass
    );

}

if(opacitySlider){

    opacitySlider.addEventListener(
        "input",
        updateGlass
    );

}

if(radiusSlider){

    radiusSlider.addEventListener(
        "input",
        updateGlass
    );

}

if(
    blurSlider &&
    opacitySlider &&
    radiusSlider &&
    glassCard &&
    glassCSS
){
    updateGlass();
}

document
.getElementById(
"copy-glass"
)
.addEventListener(
"click",
()=>{

navigator.clipboard.writeText(
glassCSS.value
);

const copyBtn =
document.getElementById(
"copy-glass"
);

copyBtn.innerText =
"✓ Copied";

setTimeout(()=>{

copyBtn.innerText =
"Copy CSS";

},2000);

});

color1.addEventListener(
"input",
updateGradient
);

color2.addEventListener(
"input",
updateGradient
);

direction.addEventListener(
"change",
updateGradient
);

updateGradient();

document
.getElementById(
"copy-gradient"
)
.addEventListener(
"click",
()=>{

navigator.clipboard.writeText(
cssOutput.value
);

const copyBtn =
document.getElementById(
"copy-gradient"
);

copyBtn.innerText =
"✓ Copied";

setTimeout(()=>{

copyBtn.innerText =
"Copy CSS";

},2000);
}
);



document
.getElementById(
"random-gradient"
)
.addEventListener(
"click",
()=>{

const randomColor=()=>{

return "#"+
Math.floor(
Math.random()*16777215
)
.toString(16)
.padStart(6,'0');
};

color1.value=randomColor();
color2.value=randomColor();

incrementGradientCount();

updateGradient();

});

document
.querySelectorAll(".preset-btn")
.forEach(button=>{

    button.addEventListener(
        "click",
        ()=>{

            color1.value =
            button.dataset.c1;

            color2.value =
            button.dataset.c2;

            incrementGradientCount();

            updateGradient();

        }
    );

});

document
.getElementById(
"save-gradient"
)
.addEventListener(
"click",
()=>{

favorites.push({

color1:
color1.value,

color2:
color2.value,

direction:
direction.value

});

localStorage.setItem(

"jayLabsFavorites",

JSON.stringify(
favorites
)

);
incrementGradientCount();
renderFavorites();

});

const passwordLength =
document.getElementById(
"password-length"
);

const lengthValue =
document.getElementById(
"length-value"
);

const passwordOutput =
document.getElementById(
"generated-password"
);

const strengthFill =
document.getElementById(
"strength-fill"
);

function generatePassword(){

    const upper =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const lower =
    "abcdefghijklmnopqrstuvwxyz";

    const numbers =
    "0123456789";

    const symbols =
    "!@#$%^&*()_+-=[]{}";

    let chars = "";

    if(
        document.getElementById(
        "uppercase"
        ).checked
    ){
        chars += upper;
    }

    if(
        document.getElementById(
        "lowercase"
        ).checked
    ){
        chars += lower;
    }

    if(
        document.getElementById(
        "numbers"
        ).checked
    ){
        chars += numbers;
    }

    if(
        document.getElementById(
        "symbols"
        ).checked
    ){
        chars += symbols;
    }

    if(chars === ""){

        showToast(
        "Select at least one option"
        );

        return;
    }

    let password = "";

    for(
        let i=0;
        i<passwordLength.value;
        i++
    ){

        password +=
        chars.charAt(
        Math.floor(
        Math.random() *
        chars.length
        )
        );

    }

    passwordOutput.value =
    password;

    updateStrength();
}

function updateStrength(){

    const length =
    passwordLength.value;

    let strength = 0;

    if(length >= 8){
        strength += 25;
    }

    if(length >= 12){
        strength += 25;
    }

    if(length >= 16){
        strength += 25;
    }

    if(length >= 24){
        strength += 25;
    }

    strengthFill.style.width =
    `${strength}%`;
}

passwordLength.addEventListener(
"input",
()=>{

    lengthValue.textContent =
    passwordLength.value;

});

document
.getElementById(
"generate-password"
)
.addEventListener(
"click",
generatePassword
);

document
.getElementById(
"copy-password"
)
.addEventListener(
"click",
()=>{

navigator.clipboard.writeText(
cssOutput.value
);

const copyBtn =
document.getElementById(
"copy-password"
);

copyBtn.innerText =
"✓ Copied";

setTimeout(()=>{

copyBtn.innerText =
"Copy";

},2000);

});

renderFavorites();

renderHistory();

generatePassword();