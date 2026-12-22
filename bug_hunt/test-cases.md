 Bug-hunt shop: test cases 
| Test | Steps | Expected | Actual | Pass? |
|---|---|---|---|---|
| T1 | Read every item name on the product list | All names spelled correctly |Notebook is spelled incorrectly |NO |
| T2 | Click Add on Notebook | "Notebook ¥12" in the order; Total ¥12 |"Notebook ¥12" in the order; Total ¥12 |YES |
| T3 | Click Add on Pens (3) | Total goes up by ¥6 |Total goes up by $60 |NO |
| T4 | Compare Printing on the product list with the order | Same price in both places |Not the same |NO |
| T5 | Add an item, choose a time, leave name empty, Place order | A message asks for your name |No messages |NO |
| T6 | Open the Pick-up time list | Only times when the shop is open (8:30 to 17:30) |There is a 18:00 |NO |
| T7 | Click the "About us" | A file about the campus shop appears | Nothing is found |NO|
| T8 | Try to find the open time of the shop | Easy to figure out | Hard to distinguish in a rush |NO|
