# Manual test plan

Run `npm run seed` and `npm run dev` first.

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create an account | The dashboard opens and says that the list is empty |
| 2 | Add three medicines: yesterday, in 30 days, in 31 days | Statuses are Expired, Expiring soon and Valid |
| 3 | Search, filter by status and category, change the sorting | The list changes. A page refresh keeps the filters |
| 4 | Open Reminders | There are two reminders. "Mark as read" lowers the number in the menu |
| 5 | Change the expired medicine to a date next year | Its status is Valid and its reminder is gone |
| 6 | Open an expired medicine and follow the link | The disposal articles open |
| 7 | Open the dashboard and click "Print the expired ones for the pharmacy" | A page with only the expired medicines opens. Print hides the buttons |
| 8 | Submit an empty "Add medicine" form | Messages appear under the wrong fields and the cursor moves to the first one |
| 9 | Log in as admin, create an unpublished article | It is in the admin list and not in Education |
| 10 | Publish the article | It appears in Education |
| 11 | Log in as a normal user and open `/admin` | "This page does not exist" |
| 12 | Copy the address of a medicine and open it from another account | "Medicine not found." |
| 13 | Repeat steps 2 to 4 in a narrow window (375 px) | Everything fits without sideways scrolling |
| 14 | Use the app with the keyboard only | Every control can be reached and the focus is visible |
