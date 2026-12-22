# Problembehandlung

## Download issues

Wenn du beim Herunterladen deines Programms auf den EV3 Stein Probleme hast, probiere diese Lösungsmöglichkeiten aus.

### Check your **@drivename@** firmware

Damit MakeCode funktioniert, muss die Firmware-Version **1.10E** oder neuer auf deinem Stein installiert sein.

#### ~hint

Die Firmware ist die Software, mit der alle grundlegenden Funktionen des EV3 Steins ausgeführt werden. Deine Programme und die Firmware müssen zusammenarbeiten, damit der EV3 Stein deine Befehle ausführt. Auf deinem EV3 Stein ist die Firmware bereits vorinstalliert. Es kann aber sein, dass sie aktualisiert werden muss, damit sie mit MakeCode funktioniert.

#### ~

So überprüft du, welche Firmware-Version auf deinem EV3 Stein installiert ist:

1. Öffne die **Einstellungen** (über das Schraubenschlüssel-Symbol).
2. Wähle **Stein-Info** aus und drücke auf ENTER.

![Stein-Info-Menü](/static/setup/brickinfo.jpg)

3. Prüfe die Versionsnummer unter **Stein-FW:**

![Stein Firmwareversion](/static/setup/brickfw.jpg)

Wenn dir das Menü „**Stein-Info**“ nicht angezeigt wird oder die Version älter ist als **1.10E**, **musst du deine Firmware aktualisieren**.

### Upgrade your **@drivename@**

Wenn deine Firmware-Version älter ist als **1.10E**, musst du eine aktuellere Version installieren. Du kannst die Firmware über das **EV3 Lab** oder die Software **EV3 Programmieren** aktualisieren. Alternativ kannst du die Aktualisierung manuell vornehmen, indem du die Installationsdatei für die Firmware herunterlädst. Auf der Support-Webseite für die [Firmware-Aktualisierung](https://education.lego.com/en-us/support/mindstorms-ev3/firmware-update).

#### ~ hint

**Empfohlen:** Aktualisierung mit dem **[EV3 Gerätemanager](https://ev3manager.education.lego.com/)**

#### ~

## Can I see the **@drivename@** drive on my computer?

Wenn dein EV3 Stein mit deinem Computer verbunden ist, sollte ein neues Laufwerk namens **@drivename@** als angeschlossenes Gerät angezeigt werden.

Im Windows-Explorer sieht dies wie folgt aus:

![@drivename@-Laufwerk im Windows Explorer](/static/setup/ev3-drive-windows.png)

Wenn das **@drivename@** Laufwerk nicht angezeigt wird, überprüfe, ob dein Stein eingeschaltet und das USB-Kabel richtig eingesteckt ist.

### The display on the EV3 Brick is blank

Vergewissere dich, dass dein EV3 Stein aufgeladen und eingeschaltet ist. Wenn er sich nicht einschalten lässt, stecke das Ladegerät zunächst in die Steckdose und schließe es dann an deinen EV3 Stein an. Lässt er sich nun einschalten?

### I still can't see my @drivename@ drive

Vergewissere dich, dass ein Ende des USB-Kabels fest in den USB-Anschluss deines Computers und das andere Ende in den EV3 Stein gesteckt ist. Wenn dein **@drivename@** Laufwerk danach noch immer nicht angezeigt wird, probiere einen anderen USB-Anschluss am Computer aus. Wenn auch das nicht funktioniert, ist möglicherweise dein Kabel defekt oder du musst den EV3 Stein zurücksetzen.

## Why can't I delete my program (\*.uf2) files from the Brick? #deletefiles

There's a bug in the firmware which prevents you from deleting the programs (`*.uf2` files) from your EV3 Brick. There isn't a firmware update to fix this yet.

We have prepared a special program that lets you delete UF2 files from the brick.
Download [these PDF instructions](/file-manager.pdf) and drop the PDF on the brick drive.
This will present you with an menu for deleting files.

This updated version of File Manager (v2.0) can delete both programs and other files (`.rtf`, `.csv`, `.txt`, etc.), and can even delete itself from the brick (required for competitions when all extra programs must be removed).

For other common questions, try the FAQ page https://makecode.mindstorms.com/faq.

## How do I reset my EV3 Brick?

If you think your USB connection is good and you still can't see your **@drivename@** drive, try giving the EV3 Brick a reset. You can follow these steps to reset:

1. Drücke mit einem Finger auf die **Zurück**-Taste. Halte sie gedrückt.
2. Drücke jetzt mit zwei Fingern der anderen Hand auf die **linke** und die **mittlere** Taste und halte sie gedrückt. Du hältst nun diese beiden Tasten zusammen mit der **Zurück**-Taste gedrückt.
3. Jetzt kannst du zuerst die **Zurück**-Taste loslassen.
4. Sobald auf dem EV3 Stein „Wird gestartet...“ angezeigt wird, kannst du die **linke** und **mittlere** Taste ebenfalls loslassen.

You can also watch this [How to Reset](https://www.lego.com/en-us/videos/themes/mindstorms/how-to-reset-the-ev3-p-brick-fbcbdbed398e4e12a7ce30fa662c54be) video.

## LEGO® Support

If you've checked everything here and can't get the **@drivename@** drive to show up on your computer, you can't make the EV3 Brick reset, or your program just won't download, then try the [Troubleshooting Walkthrough](https://www.lego.com/en-us/service/help/products/themes-sets/mindstorms/lego-mindstorms-ev3-troubleshooting-walkthrough-408100000009798).

You can also find more help at [LEGO Support](https://www.lego.com/en-us/mindstorms/support).
