# Cruise Control

Erfahre, wie Du Motorgeschwindigkeiten festlegst und einstellst.

## Aktivität 1

Erhöhe die Motorgeschwindigkeit, wenn Berührungssensor `1` gedrückt wird.

```blocks
let speed = 0;
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    if (speed < 100)
        speed = speed + 10;
    motors.largeBC.run(speed);
}) 
```

## Aktivität 2

Füge die Aktion "Reduzieren" der Motorgeschwindigkeit hinzu, wenn Berührungssensor `2` gedrückt wird.

```blocks
let speed = 0;
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    if (speed < 100)
        speed = speed + 10;
    motors.largeBC.run(speed);
}) 
sensors.touch2.onEvent(ButtonEvent.Pressed, function () {
    if (speed > -100)
        speed = speed - 10;
    motors.largeBC.run(speed);
}) 
```

## Aktivität 3

Gestalte Deinen Code um, indem Du den Beschleunigungs- und Verlangsamungscode in die Funktionen `||functions:Beschleunigen||` und `||functions:Verlangsamen||` auslagerst. Lasse die Motoren mit der neuen Geschwindigkeit in einer `||functions:update|||` Funktion laufen.

```blocks
let speed = 0
function Verlangsamen() {
    if (speed > -100) {
        speed = speed - 10
    }
}
function Beschleunigen() {
    if (speed < 100) {
        speed = speed + 10
    }
}
function update() {
    brick.clearScreen()
    brick.showString("Geschwindigkeit: " + speed, 1)
    motors.largeBC.run(speed)
}
sensors.touch2.onEvent(ButtonEvent.Pressed, function () {
    Beschleunigen()
    update()
})
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    Verlangsamen()
    update()
})
```