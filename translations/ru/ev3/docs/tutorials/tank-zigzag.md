# Танковый зигзаг

В этом примере показано, как использовать блок [независимого управления](/reference/motors/synced/tank) для синхронной работы двух больших моторов. [Приводная платформа EV3](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/building-instructions/ev3-rem-driving-base-79bebfc16bd491186ea9c9069842155e.pdf) будет двигаться зигзагом.

```blocks
/**
 * Use the tank block to keep large motors synched. 
 Use this code with a EV3 driving base.
 */
forever(function () {
    brick.showImage(images.eyesMiddleRight)
    motors.largeBC.tank(50, 10, 2, MoveUnit.Rotations)
    brick.showImage(images.eyesMiddleLeft)
    motors.largeBC.tank(10, 50, 2, MoveUnit.Rotations)
})
```