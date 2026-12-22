# Programmieren in MakeCode

This guide helps users who are used to working with @boardname@ become familiar with using blocks in MakeCode.

## Blöcke zusammenrasten

Just like in LabView, blocks in the MakeCode editor can be dragged from the cabinet and snapped together to create a sequence of program instructions.

Wirf einen Blick auf das LabView-Programm unten: Es **startet,**schaltet Motor A ein, wartet eine Sekunde und stoppt schließlich Motor A.

![Blocksequenz](/static/labview/sequencing.png)

Die Blöcke in MakeCode haben ähnliche Funktionen und passen auf die gleiche Weise zusammen: Sie rasten in den Block `||loops:beim Start||` und verbinden sich vertikal.

```blocks
motors.largeA.run(50)
pause(1000)
motors.largeA.stop()
```

Jedes Blockprogramm kann in JavaScript konvertiert werden und Du kannst es auch als Codezeilen bearbeiten.

```typescript
motors.largeA.run(50)
pause(1000)
motors.largeA.stop()
```

## Download zum EV3

Bevor du dein Programm auf dem EV3 Baustein ausführst, kannst du es zuerst im Simulator ausprobieren. Der MakeCode Editor enthält einen Simulator im Browser, mit dem Du Deinen Code testen kannst. Du kannst Änderungen an Deinem Programm vornehmen und diese im Simulator ausprobieren, um sicherzustellen, dass Dein Code so funktioniert, wie Du möchtest. Der Simulator weiß, wenn Du Deinen Code ändern und er wird automatisch neu gestartet, um den neuen Code auszuführen.

Sobald du bereit bist, dein Programm auf den EV3 Baustein zu übertragen, klicke auf den `|Download|` Button und folge den Anweisungen.

## Einzelmotoren

Dieses Programm steuert einen großen Motor auf Port A auf verschiedene Weise. Es setzt nur die Geschwindigkeit und dann die Geschwindigkeit für: eine Menge Zeit, Winkel der Bewegung und eine Reihe von Drehungen.

![Single motor blocks](/static/labview/motors.png)

```blocks
motors.largeA.run(50);
motors.largeA.run(50, 1000, MoveUnit.MilliSeconds);
motors.largeA.run(50, 360, MoveUnit.Degrees);
motors.largeA.run(50, 1, MoveUnit.Rotations);
motors.largeA.stop();
```

## Steuerung

Die **Lenkung** Blöcke ermöglichen es dir, zwei Motoren mit einer präzisen Geschwindigkeit zu synchronisieren. Du kannst auch die Dauer, Winkel oder Anzahl der Drehungen für die Motoren festlegen.

![Lenkungsblöcke](/static/labview/steer.png)

```blocks
motors.largeBC.steer(0, 50);
motors.largeBC.steer(0, 50, 1000, MoveUnit.MilliSeconds);
motors.largeBC.steer(0, 50, 360, MoveUnit.Degrees);
motors.largeBC.steer(0, 50, 1, MoveUnit.Rotations);
motors.largeBC.stop();
```

### ~ hint

The **turn ratio range is -200, 200** unlike LabView who used -100,100.

### ~

## Kettenfahrzeug

The **tank** blocks control the speed of two motors. These are commonly used for a differential drive robot. The blocks can also specify the duration, angle, or number of rotations.

![Tank block](/static/labview/tank.png)

```blocks
motors.largeBC.tank(50, 50);
motors.largeBC.tank(50, 50, 1000, MoveUnit.MilliSeconds);
motors.largeBC.tank(50, 50, 360, MoveUnit.Degrees);
motors.largeBC.tank(50, 50, 1, MoveUnit.Rotations);
motors.largeBC.stop();
```

## Auslaufen und Bremsen

By default, all motors coast when any command used to move finishes. You can keep them from coasting with the `||motors:set brake||` block.

![Brake block](/static/labview/brake.png)

```blocks
motors.largeD.setBrake(true);
motors.largeD.run(50, 1, MoveUnit.Rotations)
```

## Motoren umkehren und regulieren

If you wan to change the direction that a motor turns, use the `||motors:set inverted||` block.

![Brake block](/static/labview/invertmotor.png)

```blocks
motors.largeA.setInverted(true);
```

By default, the speed of motors is regulated. This means that if your robot goes up a hill, the regulator will adjust the power to match the desired speed. You can disable this feature using `||motors:set regulated||`.

![Brake block](/static/labview/unregulatedmotor.png)

```blocks
motors.largeA.setRegulated(false);
```

## Stein

The **Brick** category has a number of blocks to display graphics on the brick screen.

![brick image](/static/labview/brickimage.png)

```blocks
brick.clearScreen()
brick.showImage(images.expressionsWink)
```

![brick status light](/static/labview/brickstatuslight.png)

```blocks
brick.setStatusLight(StatusLight.Off);
brick.setStatusLight(StatusLight.Red);
brick.setStatusLight(StatusLight.OrangePulse);
```

## Warten (pausieren)

It is quite common to have to wait for a task to finish or for a sensor state to change, such as when a touch button pressed. The `||loops:pause||` and `||sensors:pause until||` blocks provide a way for your program to wait for a period of time.

![pause for time](/static/labview/pausefortime.png)

```blocks
motors.largeD.run(50)
pause(1000)
motors.largeD.stop();
```

![pause for touch](/static/labview/pausefortouch.png)

```blocks
motors.largeD.run(50)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
motors.largeD.stop();
```

![pause for distance](/static/labview/pausefordistance.png)

```blocks
motors.largeD.run(50)
sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectNear)
motors.largeD.stop();
```

You can also use the `||loops:pause until||` block to wait on any [boolean](/types/boolean) expression. As your program runs, it waits until the condition (expression) inside becomes true.

```blocks
motors.largeD.run(50)
pauseUntil(() => sensors.touch1.isPressed())
motors.largeD.stop()
```

## Schleifen

![Single loop](/static/labview/loopinfinite.png)

```blocks
forever(() => {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);
})
```

![While loop](/static/labview/while.png)

```blocks
for(let i = 0; i < 10; i++) {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);
}
let k = 0;
while(k < 10) {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);    
    k++;
}
```

## Variablen

![Variable block](/static/labview/speedoflightvar.png)

```blocks
let light = 0;
forever(function () {
    light = sensors.color3.light(LightIntensityMode.Reflected);
    motors.largeD.run(light)
})
```

## Konkurrierende Schleifen

You can start up multiple `||loops:forever||` loops that run at the same time. Actually, only the code in just one of the loops is really running at any exact moment in time. Each loop, though, gets a turn to run all of its code and this makes them run [*concurrently*](https://en.wikipedia.org/wiki/Concurrent_computing).

![Multiple loops running at the same time](/static/labview/multipleloops.png)

```blocks
forever(() => {
    motors.largeD.run(50, 1, MoveUnit.Rotations);
    motors.largeD.run(-50, 1, MoveUnit.Rotations);
})
forever(() => {
    brick.showImage(images.eyesMiddleRight)
    pause(1000)
    brick.showImage(images.eyesMiddleLeft)
    pause(1000)
})
```

## Bedingungen

The `||logic:if||` block allows you to run different code depending on whether some condition ([boolean](/types/boolean) expression) is `true` or `false`. Also, this is similar to the `||loops:switch||` block.

![Brake block](/static/labview/ife.png)

```blocks
forever(function() {
    if(sensors.touch1.isPressed()) {
        motors.largeD.run(50)
    } else {
        motors.largeD.stop()
    }
})
```

## Zufall

The `||math:pick random||` block returns a random number selected from a range of numbers.

![Brake block](/static/labview/random.png)

```blocks
forever(function () {
    motors.largeBC.steer(Math.randomRange(-5, 5), 50)
    pause(100)
})
```