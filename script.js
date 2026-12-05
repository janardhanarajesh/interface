
const board = document.getElementById("boardType");
const confi = document.getElementById("ConfigurePins");

let dct = {};

async function uploadDictionary() {
    try {
        const response = await fetch("https://interface-api.vercel.app/updat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dct)
        });

        const result = await response.json();
        console.log("Uploaded:", result);

    } catch (error) {
        console.log("Upload failed:", error);
    }
}

// Only ONE upload interval
setInterval(uploadDictionary, 500);

function BoardSelect() {

    const boardType = board.value;
    confi.innerHTML = "";

    if (boardType === "esp8266") {

        const pins = document.createElement("select");

        const pinnum = [
            "--Number of pins--",
            "1", "2", "3", "4", "5", "6",
            "7", "8", "9", "10", "11"
        ];

        for (let i of pinnum) {
            let opt = document.createElement("option");
            opt.value = i;
            opt.innerText = i;
            pins.appendChild(opt);
        }

        confi.appendChild(pins);

        pins.addEventListener("change", function () {

            confi.querySelectorAll(
                ".pin-select, .submit-btn, .pin-buttons"
            ).forEach(el => el.remove());

            const num = parseInt(pins.value);

            if (isNaN(num)) return;

            const pin = [
                "--Pin--", "D0", "D1", "D2", "D3",
                "D4", "D5", "D6", "D7", "D8",
                "TX", "RX", "A0"
            ];

            for (let i = 0; i < num; i++) {

                let pinn = document.createElement("select");

                pinn.id = "pin" + i;
                pinn.className = "pin-select";

                for (let k of pin) {
                    let opt = document.createElement("option");
                    opt.value = k;
                    opt.textContent = k;
                    pinn.appendChild(opt);
                }

                confi.appendChild(pinn);
            }

            let sub = document.createElement("button");

            sub.innerText = "Submit";
            sub.className = "submit-btn";

            confi.appendChild(sub);

            sub.addEventListener("click", function (e) {

                e.preventDefault();

                const oldButtons = confi.querySelector(".pin-buttons");

                if (oldButtons) oldButtons.remove();

                const buts = document.createElement("div");
                buts.className = "pin-buttons";

                // Reset the dictionary for the new configuration
                dct = {};

                for (let i = 0; i < num; i++) {

                    let selectedPin =
                        document.getElementById("pin" + i).value;

                    if (selectedPin === "--Pin--") {
                        alert("Please select all pins");
                        return;
                    }

                    if (selectedPin in dct) {
                        alert("Please select different pins");
                        return;
                    }

                    // Initialize every selected pin to LOW
                    dct[selectedPin] = 0;

                    let but = document.createElement("button");

                    but.innerText = selectedPin;
                    but.type = "button";

                    but.addEventListener("click", function () {

                        dct[selectedPin] =
                            dct[selectedPin] === 1 ? 0 : 1;

                        console.log("Current dictionary:", dct);

                        uploadDictionary();
                    });

                    buts.appendChild(but);
                }

                confi.appendChild(buts);

                // Send initial pin states immediately
                uploadDictionary();
            });
        });
    }

    console.log(boardType);
}
