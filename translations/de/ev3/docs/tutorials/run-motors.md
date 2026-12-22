# Motoren starten

## Anleitung @unplugged

Verwende die Tasten, um den großen Motor und den mittleren Motor zu starten und zu stoppen.

![Motoren im Simulator laufend](/static/tutorials/run-motors/run-motors.gif)

## Schritt 1

Öffne das `||brick:Stein||`-Fach. Ziehe **2** `||brick:wenn Taste||`-Blöcke irgendwo auf die Arbeitsfläche.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
```

## Schritt 2

Verwende in den `||brick:wenn Taste||` Blöcken das drop-down Menü um `nach oben` und `nach unten`-Tasten auszuwählen.

![Button-Dropdown-Auswahl](/static/tutorials/run-motors/on-button-dropdown.png)

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {

})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {

})
```

## Schritt 3

Öffne das Steinmenü `||motors:Motoren||`. Ziehe **2** `||motors:run||` Blöcke in den Arbeitsbereich und ziehe einen davon jeweils in den `||brick:wenn Taste||` ein.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
```

## Schritt 4

Die `||motors:laufen lassen||` Blöcke legen fest, welche Motorart ausgeführt werden soll (Großer Motor oder mittlerer Motor), und an welchem Port der Motor angeschlossen ist (Ports A, B, C oder D). Die Standardeinstellung ist, den großen Motor, der an Anschluss A angeschlossen ist, mit einer Geschwindigkeit von 50 % laufen zu lassen.

Wenn wir den `nach unten`-Knopf drücken, wollen wir, dass der Motor rückwärts läuft. Im `||motors:laufen lassen||`-Block, der im `||brick:wenn Taste nach unten gedrückt||`-Block ist, ändere den Geschwindigkeitswert von`50%` auf `-50%`.

![Motorgeschwindigkeitsauswahlfeld](/static/tutorials/run-motors/run-speed-field.png)

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
```

## Schritt 5

Öffne den`||brick:Stein||` Werkzeugkasten und hole **2** `||brick:wenn Taste||`-Block heraus. Verwende in den `||brick:wenn Taste||` Blöcken das drop-down Menü um `nach links` und `nach rechts`-Tasten auszuwählen.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {

})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {

})
```

## Schritt 6

Öffne das Steinmenü `||motors:Motoren||`. Drag out **2** `||motors:laufen lassen||` blocks onto the Workspace, and drop one of them each into the `||brick:wenn Taste nach links||` and `||brick:wenn Taste nach rechts||` blocks.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
```

## Schritt 7

Für die `||motors:run||` Blöcke, die sich in den `||brick:wenn linke Taste||` und `||brick:wenn rechte Taste||` befinden, verwende das Dropdown-Menü um einen `medium motor` auf Port `D` auswählen.

![Motortyp-Dropdown-Liste auswählen](/static/tutorials/run-motors/run-motor-dropdown.png)   
![Wähle ein Motor-Port-Dropdown](/static/tutorials/run-motors/motor-port-dropdown.png)

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(50)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(50)
})
```

## Schritt 8

In den Blöcken `||motors:run medium motor||` klicke auf das Plus-Symbol **(+)** um die Blöcke zu erweitern. Ändern Sie die Anzahl der Drehungen von `0` auf `5`.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(50, 5, MoveUnit.Rotations)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(50, 5, MoveUnit.Rotations)
})
```

## Schritt 9

Lass uns auch die Geschwindigkeit ändern, mit der unser Mittlere Motor läuft. Ändere im `||motors:Mittleren Motor laufen lassen||` Block, der sich im `||brick:wenn Taste nach links||`-Block befindet, die Geschwindigkeit von `50%` auf `10%`.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(10, 5, MoveUnit.Rotations)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(50, 5, MoveUnit.Rotations)
})
```

## Schritt 10

Im `||motors:Mittleren Motor laufen lassen||`-Block der sich im `||brick:wenn Taste nach rechts||`-Block befindet, ändere die Geschwindigkeit von `50%` auf `100%`.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(-50)
})
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(10, 5, MoveUnit.Rotations)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumD.run(100, 5, MoveUnit.Rotations)
})
```

## Schritt 11

Schließlich fügen wir noch eine Möglichkeit hinzu, alle unsere Motoren anzuhalten. Öffne das `||brick:Stein||`-Fach. Ziehe einen `||brick:wenn Taste||`-Block auf die Arbeitsfläche.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () { 
    motors.largeA.run(50) 
}) 
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () { 
    motors.largeA.run(-50) 
}) 
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () { 
    motors.mediumD.run(10, 5, MoveUnit.Rotations) 
}) 
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () { 
    motors.mediumD.run(100, 5, MoveUnit.Rotations) 
}) 
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () { 
     
})
```

## Schritt 12

Öffne das `||motors:Motoren||`-Fach. Ziehe einen `||motors:alle Motoren abschalten||`-Block auf die Arbeitsfläche und lasse ihn im Block `||brick:wenn Taste Enter||` fallen.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () { 
    motors.largeA.run(50) 
}) 
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () { 
    motors.largeA.run(-50) 
}) 
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () { 
    motors.mediumD.run(10, 5, MoveUnit.Rotations) 
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () { 
    motors.mediumD.run(100, 5, MoveUnit.Rotations) 
}) 
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () { 
    motors.stopAll() 
}) 
```

## Schritt 13

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um dein Programm auf dem EV3-Stein zu speichern.

Schließe einen großen Motor an Anschluss A und einen mittleren Motor an Anschluss D an. Teste dein Programm; drücke dazu auf die verschiedenen Tasten, um zu sehen, ob die richtigen Motoren wie erwartet laufen.