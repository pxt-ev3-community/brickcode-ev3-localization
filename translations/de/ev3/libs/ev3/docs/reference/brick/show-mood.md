# zeige Stimmung

Eine Stimmung auf dem Stein anzeigen. A mood will have a image on the display along with a sound and solid or flashing light.

```sig
brick.showMood(moods.sleeping)
```

You can choose one of several moods to show on the display. Use a mood to help show what your @boardname@ is doing at the moment.

## Parameter

**mood**: Eine Stimmung, die auf dem Baustein angezeigt wird. Wähle eine dieser Stimmungen aus:

> * `schläft`

* `wach`
* `müde`
* `wütend`
* `traurig`
* `dizzy`
* `knockedOut`
* `middleLeft`
* `middleRight`
* `love`
* `winking`
* `neutral`

## Beispiel

Show a `winking` mood on the brick.

```blocks
brick.showMood(moods.winking)
```

## Siehe auch

[show image](/reference/brick/show-image)