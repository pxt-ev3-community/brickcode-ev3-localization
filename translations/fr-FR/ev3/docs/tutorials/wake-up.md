# Réveille toi !

## Introduction @unplugged

Show different moods on your @boardname@.

![Show mood on the screen](/static/tutorials/wake-up/show-mood.gif)

## Etape 1 @fullscreen

Open the `||brick:Brick||` Toolbox drawer. Faites glisser le bloc `||brick:show mood||` sur l'espace de travail, et placez le dans le bloc `||loops:on start||`. Vous devriez entendre et voir le clic de bloc en place.

```blocks
brick.showMood(moods.sleeping)
```

## Marche à suivre (2ᵉ étape)

Remarquez que votre brique EV3 ronfle les yeux fermés dans le simulateur! Réveillons-la. Ouvrez le boite d'outils `||brick:Brick||`. Drag out **2** more `||brick:show mood||` blocks and drop them into the `||brick:on start||` block also.

```blocks
brick.showMood(moods.sleeping) 
brick.showMood(moods.sleeping) 
brick.showMood(moods.sleeping) 
```

## Etape 3

Dans le deuxième bloc `||brick:show mood||` , cliquez sur le menu déroulant pour sélectionner l'humeur fatiguée.

![Show mood dropdown selections](/static/tutorials/wake-up/show-mood-dropdown-1.png)

```blocks
brick.showMood(moods.sleeping) 
brick.showMood(moods.tired) 
brick.showMood(moods.sleeping) 
```

## Marche à suivre (4ᵉ étape)

Dans le troisième `||brick:show mood||` bloc, cliquez sur le menu déroulant pour sélectionner l’ambiance d’amour.

![Show mood dropdown selections](/static/tutorials/wake-up/show-mood-dropdown-2.png)

```blocks
brick.showMood(moods.sleeping) 
brick.showMood(moods.tired) 
brick.showMood(moods.love)
```

## Etape 5

Maintenant, connectez votre brique EV3 à l'ordinateur avec le câble USB, et cliquez sur le bouton **Télécharger** en bas de votre écran. Suivez les instructions pour enregistrer votre programme dans l'élément.