# Campus Stationery

## Week 3 reflection

**Which bug was hardest to find, and why?**

The bug with the user name. It was not that obvious: nothing crashed, the page just behaved wrongly.

**Why should you write the expected result before you try a test?**

Because the expected result is the standard that tells you whether the result is correct or not.

**Which Crazy 8s idea did you choose for Chen Jing, and why?**

I chose the side-by-side product list and live cart layout for Chen Jing. It lets her check prices, adjust items and finish her order fast in the short break between classes.

## Week 4 reflection

**Which part of the page was hardest to write, and how did I find and fix my mistake?**

Hardest part: the order form. I found the mistake by clicking the label and seeing that the cursor did not move, then fixed it by changing the `for` value to `pickup`.

**Where does my page follow my wireframe, and where did I change it?**

I kept the header, four product cards, order panel and form. I changed four things: added a nav for the second page, moved each Add button inside its card, replaced the image boxes with `aria-label`ed emoji, and swapped the pick-up text box for a `<select>` so an invalid time cannot be typed.

**Why do some class and id names have to be typed exactly as the lab says?**

Because CSS and JavaScript find elements by matching those exact strings. A typo or a rename throws no error at all — the styling and the scripting just silently do nothing.

## Week 5 reflection

**Which CSS idea (box model, flexbox or media query) made the biggest difference, and why?**

The media query made the biggest difference. It switches the layout between laptop and phone screens automatically, so I do not need a second page for mobile.

**What did DevTools show me that I could not see in my code?**

DevTools shows the real-time styles, the box model of a chosen element, layout bugs and console errors. Reading the code alone, I cannot see which rule wins or what the finished page is actually doing.

**One change I tried in DevTools and kept.**

I tested the success and error message styles (`.message.success`, `.message.error`) in DevTools and kept them in my `style.css`.

## Week 6 reflection

**In my own words, what happens between clicking Add and the page fully changing?**

Four steps run inside one click handler. It reads this button's `data-name` and `data-price`, turns the price text into a number, and if this is the first item it removes the "Nothing added yet" line. Then it builds a new `<li>`, writes "name ¥price" into it and appends it to the order list. Last, it adds the price to `total`, adds one to `itemCount`, and writes the new total into `#total`. The page only repaints after the function has finished, which is why the list and the total always agree.

**Describe one bug I hit (or set on purpose), the clue I saw, and how I fixed it.**

`console.log` printed `undefined` instead of 4. The clue was that I had written `.length` twice: `querySelectorAll(".add").length` already returns a number, and a number has no `.length`. I fixed it by keeping the NodeList (`const addButtons = document.querySelectorAll(".add")`) and reading `.length` only where I print it. A second one: the total showed `012`, because `dataset.price` is text, so `total + price` joined two strings instead of adding numbers. `Number()` fixed it.

**Why do we put the Clear steps inside a named function?**

Because a named function can be reused. Week 7 needs the same reset after the order is placed, and there I only have to call `clearOrder()` instead of copying five lines. It also gives the reset one name, so anyone reading `script.js` knows what it does without reading the body.

## Week 7 reflection

**What happened in the red box with the `img onerror` input, and why?**

The red box runs `innerHTML`, so the browser treated my text as HTML: it built a real `<img>` element and tried to load `src="x"`. That load failed, which fired the `onerror` attribute, and the JavaScript inside it ran — an alert saying "hacked". So a string typed into a text box became code inside my page. The green box uses `textContent`, so the same input stayed as visible characters and nothing ran. That is why user text must go in with `textContent`, never `innerHTML`.

**2. Why do real websites check input again on the server?**

Because the browser belongs to the user. In step 9 I deleted `maxlength="30"` in DevTools and the long name went in freely; only my JavaScript check caught it, and that could be removed the same way. Anyone can also skip the page and send the form straight to the server. So the checks in HTML and JavaScript are help for honest users, and the server has to check every rule again because it is the only place the attacker cannot edit.

