# Zündung

Entdecke Sensorereignisse und Sensorstatus.

## Aktivität 1

Warten Sie auf das Pressen des Berührungssensors oder die Ultraschallobjekterkennung. Zeige einen Ausdruck auf dem Bildschirm an, wenn sie auftreten.

```blocks
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    brick.showImage(images.eyesDizzy)
})
sensors.ultrasonic4.onEvent(UltrasonicSensorEvent.ObjectDetected, function () {
    brick.showImage(images.eyesTiredMiddle)
})
brick.showImage(images.eyesSleeping)
```

## Aktivität 2

Spiele einige Motorgeräusche ab, wenn der Berührungssensor `1` gleichzeitig gedrückt wird, wenn das Objekt näher kommt.

```blocks
while (true) {
    if (sensors.touch1.isPressed() &&
        sensors.ultrasonic4.distance() < 10) {
        music.playSoundEffectUntilDone(sounds.mechanicalMotorStart)
        music.playSoundEffectUntilDone(sounds.mechanicalMotorIdle);
    }
}
```

## Aktivität 3

Spiele einige Motorgeräusche ab, wenn Berührungssensor `1` gedrückt wird, wenn sowohl der `Eingabe` Button auf den Baustein gedrückt wird und ein Objekt näher kommt.

```blocks
while (true) {
    if (sensors.ultrasonic4.distance() < 10 &&
        sensors.touch1.isPressed() &&
        brick.buttonEnter.isPressed()) {
        music.playSoundEffectUntilDone(sounds.mechanicalMotorStart)
        music.playSoundEffectUntilDone(sounds.mechanicalMotorIdle);
    }
}
```