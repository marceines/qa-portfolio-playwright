# BUG-04: The sign-in error about '/inventory.html' is cut off

| | |
|---|---|
| Found by | Observed on the sign-in page while reproducing [BUG-03](BUG-03-session-expires-while-active.md) |
| Related | [BUG-03](BUG-03-session-expires-while-active.md): the session ends 10 minutes after sign-in, even while the shopper is active |
| Severity | Low |
| Priority | Medium |
| Environment | <https://www.saucedemo.com>, Windows 11. Reproduced in Firefox, Google Chrome and Microsoft Edge |
| Reported | 2026-12-17 |
| Status | Open |

## Description

The message "Epic sadface: You can only access '/inventory.html' when you are logged in." takes three lines, but the red error box is only tall enough for two. The top of the first line and the bottom of the last line ("in.") are outside the box, where white text on a white background cannot be read.

## Steps to reproduce

1. Without signing in, open <https://www.saucedemo.com/inventory.html>.

The same message, cut off the same way, appears whenever the session has ended, as in BUG-03.

## Expected result

The whole message is inside the red box and can be read, as with the shorter sign-in errors such as "Username is required".

## Actual result

The sign-in page opens with the message cut at the top of the first line and at "in." on the last line. The text is about 60 px high and the box 45 px, so it does not depend on the browser or the window size.

## Evidence

![The sign-in page: the error message does not fit in the red box](../evidence/BUG-04-sign-in-error-cut-off.png)

## Impact

The shopper can still guess the message, and the page works. The severity is Low because only the presentation is wrong. The priority is Medium because this is the message every shopper sees when their session has ended, and it is the first thing they read on the sign-in page.
