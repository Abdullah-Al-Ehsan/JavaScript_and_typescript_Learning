/* ============================================
   EVENT FLOW - How events travel the DOM
   ============================================

   Suppose user clicks the BUTTON.
   First, event travels DOWNWARD (Capturing Phase):

   window
     ↓
   document
     ↓
   html
     ↓
   body
     ↓
   parent div
     ↓
   button   ← CLICKED TARGET ELEMENT


   >> BUBBLING PHASE

   After reaching target, event travels UPWARD:

   button
     ↑
   parent div
     ↑
   body
     ↑
   html
     ↑
   document
     ↑
   window

   Event does NOT stay only on clicked element.
   It travels through the entire DOM tree.
*/


/* ============================================
   EVENT DELEGATION
   - Handle child events from a parent listener
   ============================================

   WHAT IS IT?
   Instead of adding listeners to EACH child, attach ONE listener to the PARENT.
   Works because of BUBBLING — child clicks travel up.

   WHY USE IT?
   → 1 listener instead of 100 (better performance)
   → Works on dynamically added elements too

   KEY PROPERTIES:
   event.target         → who was CLICKED (the child)
   event.currentTarget  → who is LISTENING (the parent)
*/


// ---- WITHOUT DELEGATION (problem) ----

/*
   HTML:
   <button class="btn">One</button>
   <button class="btn">Two</button>
   <button class="btn">Three</button>
*/

const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {       // N buttons = N listeners
        console.log('clicked!');
    });
});

/*
   ISSUE 1: 500 buttons = 500 listeners (memory heavy)
   ISSUE 2: Dynamically added buttons get NO listener
*/


// ---- WITH DELEGATION (solution) ----

/*
   HTML:
   <ul id="list">
     <li>Item One</li>
     <li>Item Two</li>
     <li>Item Three</li>
   </ul>
*/

const list = document.getElementById('list');

list.addEventListener('click', function(event) {    // N buttons but 1 Listener
    console.log(event.target);          // the <li> that was clicked
    console.log(event.currentTarget);   // always <ul> (the listener)
});

/*
   User clicks <li>
   → click fires on <li>  ( event.target = li )
   → bubbles up to <ul>   ( event.currentTarget = ul )
   → our listener catches it here
*/
