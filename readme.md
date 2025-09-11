1. The Difference between getElementById, getElementsByClassName, querySelector, querySelectorAll :

getElementById => getElementById("idName"):
Return only one element.(id must be unique)

getElementsByClassName => getElementsByClassName("className"):
Returns an HTMLCollection(array-like object) of all elements with that class.

querySelector => querySelector("cssSelector"):
Works with CSS selectors(#id,.class,div p),
Returns the first matched element.

querySelectorAll => querySelectorAll("cssSelector"):
Returns a NodeList of all matching elements.


2. To create and insert a new element into the DOM - 
1.Create the element- using document.createElement(),
Ex. const newDiv = document.createElement("div");-This creates a new <div> element.

2.Add content or attributes to the element,
Ex. newDiv.innerText = "Hello World!";
newDiv.classList.add("my-class");
-Here set the text inside the div and give it a CSS class.

3.Insert it into the DOM using appendChild(),
Ex.document.body.appendChild(newDiv);
-Now the new <div> will appear at the end of the page body.


3. Event Bubbling means when an event(like click) starts from the inner element and then propagates upward step by step to its parent elements.


4. Event Delegation means adding the event listener to a parent element, so it can handle events from its child elements- even if new children are added later.
Benefits:-
*No need to attach listeners to every single child.
*Works for dynamically added elements.
*More efficient.


5.preventDefault() vs stopPropagation()-

preventDefault() => Stops the default behavior of an element, blocks default action (form submit, link redirect, etc.).

stopPropagation() => Stops the event from bubbling up or capturing down to parent elements (the event won’t reach the parent).