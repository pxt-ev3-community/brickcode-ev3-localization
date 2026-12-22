# exit Program

Stops the program and returns to the brick menu

```sig
brick.exitProgram();
```

## Beispiel

Do a sequence of motor commands and stop the program.

```blocks
motors.largeA.run(50)
pause(500)
motors.stopAll()
brick.exitProgram();
```