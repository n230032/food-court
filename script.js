// ==========================================
// MODULE 1: VARIABLES AND SCOPE
// ==========================================

var canteenName = "RGUKT Royal Food Court";

const GST = 0.05;

let cart = {};

const $ = id => document.getElementById(id);

function log(id, message) {
    $(id).textContent = message;
    console.log(message);
}


// ==========================================
// FOOD MENU DATA
// ==========================================

const foods = [

    // NON-VEG ITEMS

    

    ["Chicken Fried Rice", 120, "Non-Veg",
     "photo-1603133872878-684f208fb84b"],

    ["Chicken Curry", 140, "Non-Veg",
     "photo-1603894584373-5ac82b2ae398"],

    

    


    // TIFFIN ITEMS

    ["Masala Dosa", 60, "Tiffins",
     "photo-1668236543090-82eba5ee5976"],

    

    ["samosa", 50, "Tiffins",
     "photo-1601050690597-df0568f70950"],

    


    // VEG ITEMS

    ["Veg Fried Rice", 80, "Veg",
     "photo-1603133872878-684f208fb84b"],

    ["Sandwich", 50, "Veg",
     "photo-1528735602780-2552fd46c7af"],


    // FRESH JUICES

    ["Orange Juice", 40, "Juices",
     "photo-1600271886742-f049cd451bba"],

    
    ["Mango Juice", 45, "Juices",
     "photo-1546173159-315724a31696"]
];


// ==========================================
// VARIABLE AND SCOPE DEMONSTRATION
// ==========================================

function scopeDemo() {

    let cartItems = Object.values(cart)
        .reduce((a, b) => a + b, 0);

    // Function scope

    function bill() {

        let total = 500;

        // Lexical scope

        function inner() {
            return total;
        }

        return inner();
    }

    // Block scope

    let block = "";

    if (true) {

        let discount = 50;
        const gst = 5;

        block = `Block Scope:
        Discount = ${discount}
        GST = ${gst}%`;
    }

    log("scopeOut",
        `Global var: ${canteenName}

let cart quantity: ${cartItems}

const GST: ${GST * 100}%

Function Scope: ${bill()}

Lexical Scope: ${bill()}

${block}`);
}

$("scopeBtn").onclick = scopeDemo;


// ==========================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// ==========================================

// Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}


// Function Expression

const calculateGST = function(amount) {
    return amount * GST;
};


// Arrow Function

const calculateDiscount = amount => amount * 0.10;


// Function Without Parameters

function welcome() {
    return "Welcome to " + canteenName;
}


// Function Without Return Value

function showMessage() {
    log("fnOut", "Order placed successfully (Demo).");
}


// Immediately Invoked Function Expression

(function() {
    console.log("Canteen Application Initialized");
})();


// Function Demonstrations

const demos = {

    declaration: () => calculateTotal(100, 2),

    expression: () => calculateGST(500),

    arrow: () => calculateDiscount(500),

    anonymous: function() {
        return "Anonymous callback executed";
    },

    iife: () => {

        let result;

        (function() {
            result = "IIFE executed immediately";
        })();

        return result;
    },

    parameters: () => calculateTotal(100, 3),

    welcome: welcome,

    message: () => {
        showMessage();
        return "Function without return executed";
    }
};


document.querySelectorAll("[data-fn]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const type = button.dataset.fn;

            log("fnOut", demos[type]());
        });

    });


// ==========================================
// MODULE 3: JAVASCRIPT EVENTS
// ==========================================

// Mouse Events

const mouse = $("mouseTest");

const mouseEvents = [
    "click",
    "dblclick",
    "mouseover",
    "mouseout",
    "mousedown",
    "mouseup",
    "mousemove"
];

mouseEvents.forEach(type => {

    mouse.addEventListener(type, event => {

        if (type === "mouseover") {
            mouse.style.background = "#657337";
        }

        if (type === "mouseout") {
            mouse.style.background = "";
        }

        log("eventOut", type + " event detected");
    });

});


// Keyboard Events

$("keyTest").onclick = () => {

    $("eventInput").focus();

    log("eventOut", "Type in the keyboard test field.");
};


["keydown", "keyup", "input", "change"]
    .forEach(type => {

        $("eventInput").addEventListener(type, event => {

            log("eventOut",
                type + ": " +
                (event.key || event.target.value));
        });

    });


// Form Events

$("formTest").onclick = () => {
    $("demoName").focus();
};


["focus", "blur", "input"].forEach(type => {

    $("demoName").addEventListener(type, event => {

        log("eventOut",
            type + ": " + event.target.value);
    });

});


$("demoForm").addEventListener("submit", event => {

    event.preventDefault();

    log("eventOut",
        "Form submitted: " + $("demoName").value);
});


// Document Keyboard Event

document.addEventListener("keydown", event => {

    console.log("Key pressed:", event.key);
});


// Window and Document Events

document.addEventListener("DOMContentLoaded", () => {

    console.log("Page is ready");
});


window.addEventListener("load", () => {

    console.log("Page loaded");
});


window.addEventListener("resize", () => {

    $("windowOut").textContent =
        "Window width: " + window.innerWidth;
});


window.addEventListener("scroll", () => {

    $("top").hidden = window.scrollY < 400;

}, { passive: true });


// ==========================================
// MODULE 4: EVENT TRIGGERS
// ==========================================

// Inline Event

function inlineDemo() {

    log("triggerOut", "Inline onclick executed");
}


// DOM Event Property

$("domBtn").onclick = function() {

    log("triggerOut", "DOM onclick property executed");
};


// Add Event Listener

function triggerMessage() {

    log("triggerOut", "addEventListener executed");
}

$("triggerBtn").addEventListener("click", triggerMessage);


// Remove Event Listener

$("removeListener").onclick = () => {

    $("triggerBtn").removeEventListener(
        "click", triggerMessage
    );

    log("triggerOut",
        "Event listener removed. Reload to restore.");
};


// Programmatically Trigger Click Event

$("autoBtn").onclick = () => {

    $("category").value = "All";
    $("search").value = "";

    renderMenu();

    document.querySelector('[data-add="0"]').click();

    log("triggerOut",
        "Chicken Biryani automatically added to cart.");
};


// Custom Event

$("customBtn").onclick = () => {

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {
            orderId: 101,
            status: "Success (Demo)"
        }

    });

    document.dispatchEvent(orderEvent);
};


document.addEventListener("orderPlaced", event => {

    log("triggerOut",
        `Order ${event.detail.orderId}:
         ${event.detail.status}`);
});


// ==========================================
// MODULE 5: POPUP BOXES
// ==========================================

// Alert Box

$("alertBtn").onclick = () => {

    alert("Order placed successfully! (Alert Demo)");
};


// Confirm Box

$("confirmBtn").onclick = () => {

    let result = confirm(
        "Do you want to confirm this demo order?"
    );

    if (result) {

        log("nameOut", "Order confirmed");

    } else {

        log("nameOut", "Order cancelled");
    }
};


// Prompt Box

$("promptBtn").onclick = () => {

    let name = prompt("Enter your name:");

    if (name && name.trim()) {

        log("nameOut", "Customer: " + name.trim());

    } else {

        log("nameOut", "Name entry cancelled");
    }
};


// ==========================================
// MINI APPLICATION: FOOD MENU
// ==========================================

// Format currency

const money = amount => "₹" + amount.toFixed(2);


// Display Food Items

function renderMenu() {

    const searchText = $("search").value
        .toLowerCase().trim();

    const category = $("category").value;

    $("foodGrid").innerHTML = foods.map(

        ([name, price, type, image], index) => {

            if (
                (category !== "All" && category !== type)
                ||
                !name.toLowerCase().includes(searchText)
            ) {
                return "";
            }

            return `

                <article class="food">

                    <img
                        loading="lazy"
                        src="https://images.unsplash.com/${image}?auto=format&fit=crop&w=700&q=85"
                        alt="${name} food photograph"
                    >

                    <div class="info">

                        <small>${type}</small>

                        <h3>${name}</h3>

                        <p>₹${price}</p>

                        <button data-add="${index}">
                            Add to Cart
                        </button>

                    </div>

                </article>

            `;

        }

    ).join("") || "<p>No matching food items.</p>";
}


// ==========================================
// SHOPPING CART
// ==========================================

function updateCart() {

    let subtotal = 0;

    $("cartItems").innerHTML = Object.entries(cart)

        .map(([key, quantity]) => {

            let index = Number(key);

            let [name, price] = foods[index];

            let sum = calculateTotal(price, quantity);

            subtotal += sum;

            return `

                <div class="cartrow">

                    <span>
                        ${name} · ₹${price}
                        × ${quantity} = ₹${sum}
                    </span>

                    <button
                        data-change="${index}"
                        data-delta="-1">
                        −
                    </button>

                    <button
                        data-change="${index}"
                        data-delta="1">
                        +
                    </button>

                    <button data-remove="${index}">
                        Remove
                    </button>

                </div>

            `;

        }).join("") || "<p>Your cart is empty.</p>";


    // GST Calculation

    let gst = calculateGST(subtotal);


    // Discount Calculation

    let discount = calculateDiscount(subtotal);


    // Final Bill

    let total = subtotal + gst - discount;


    $("subtotal").textContent = money(subtotal);

    $("gst").textContent = money(gst);

    $("discount").textContent = money(discount);

    $("total").textContent = money(total);

    $("orderBtn").disabled = subtotal === 0;
}


// Custom Cart Update Event

function notifyCart() {

    updateCart();

    $("cart").dispatchEvent(new Event("itemAdded"));
}


$("cart").addEventListener("itemAdded", () => {

    $("status").textContent = "Cart updated.";

    console.log("Cart updated", cart);
});


// Add Food to Cart

$("foodGrid").addEventListener("click", function(event) {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    let index = Number(button.dataset.add);

    cart[index] = (cart[index] || 0) + 1;

    notifyCart();
});


// Double Click Food Details

$("foodGrid").addEventListener("dblclick", event => {

    let card = event.target.closest(".food");

    if (card) {

        alert(
            card.querySelector("h3").textContent
            + " — "
            + card.querySelector("p").textContent
        );
    }
});


// Increase, Decrease and Remove Items

$("cartItems").addEventListener("click", event => {

    let button = event.target.closest("button");

    if (!button) return;


    // Remove Item

    if (button.dataset.remove !== undefined) {

        delete cart[button.dataset.remove];
    }


    // Increase or Decrease Quantity

    else if (button.dataset.change !== undefined) {

        let index = button.dataset.change;

        cart[index] += Number(button.dataset.delta);

        if (cart[index] <= 0) {

            delete cart[index];
        }
    }

    notifyCart();
});


// Search Food

$("search").addEventListener("input", renderMenu);

$("search").addEventListener("keyup", renderMenu);


// Category Selection

$("category").addEventListener("change", renderMenu);


// Clear Cart

$("clearBtn").onclick = () => {

    cart = {};

    notifyCart();
};


// ==========================================
// PLACE ORDER
// ==========================================

$("orderBtn").onclick = () => {

    if (!Object.keys(cart).length) return;

    let name = prompt("Enter customer name:");

    if (!name || !name.trim()) return;

    $("nameOut").textContent =
        "Customer: " + name.trim();


    // Confirm Order

    let confirmed = confirm(

        "Place order for " + name.trim() +

        "?\nFinal Bill: " + $("total").textContent

    );


    if (!confirmed) return;


    // Generate Custom Order Event

    document.dispatchEvent(

        new CustomEvent("orderPlaced", {

            detail: {

                orderId: Date.now()
                    .toString().slice(-6),

                status: "Success"

            }

        })

    );


    // Success Notification

    alert(
        "Order placed successfully! Thank you, "
        + name.trim()
    );



    cart = {};

    updateCart();

    $("status").textContent =
        "Order placed successfully.";
};




renderMenu();

updateCart();