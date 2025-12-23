namespace SpriteKind {
    export const Present = SpriteKind.create()
    export const special_present = SpriteKind.create()
}
function spawn_power_up (present: Sprite) {
    power_up = sprites.create(assets.image`star`, SpriteKind.Food)
    power_up.setPosition(present.x, present.y)
    power_up.vy = 50
    power_up.setFlag(SpriteFlag.AutoDestroy, true)
}
function on_start () {
    info.setScore(0)
    paddle.setStayInScreen(true)
    paddle.setPosition(80, 110)
    controller.moveSprite(paddle, 150, 0)
    for (let index = 0; index < 3; index++) {
        ball = sprites.create(assets.image`ball`, SpriteKind.Projectile)
        setup_ball(ball)
    }
    game_over_hitbox.bottom = 120
    game_over_hitbox.setFlag(SpriteFlag.Invisible, true)
    generate_presents()
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Player, function (sprite, otherSprite) {
    sprite.vx += sprite.x - otherSprite.x
    sprite.vy = sprite.vy * -1
    sprite.bottom = otherSprite.top - 1
})
function bounce (ball: Sprite, present: Sprite) {
    y_dif = Math.abs(ball.y - present.y)
    height = Math.idiv(present.height, 2)
    if (y_dif >= height) {
        ball.vy = ball.vy * -1
    } else {
        ball.vx = ball.vx * -1
    }
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Present, function (sprite, otherSprite) {
    bounce(sprite, otherSprite)
    destroy_present(otherSprite)
})
function destroy_present (present: Sprite) {
    info.changeScoreBy(100)
    if (present.image.equals(assets.image`special present`)) {
        present.scale = 2
        present.setKind(SpriteKind.special_present)
        pause(50)
    }
    if (randint(1, 10) == 1) {
        spawn_power_up(present)
    }
    sprites.destroy(present, effects.fire, 1000)
    if (sprites.allOfKind(SpriteKind.Present).length < 1) {
        game.over(true)
    }
}
sprites.onOverlap(SpriteKind.special_present, SpriteKind.Present, function (sprite, otherSprite) {
    destroy_present(otherSprite)
})
function make_present (x_pos: number, y_pos: number) {
    present = sprites.create(assets.image`present1`, SpriteKind.Present)
    if (randint(1, 2) == 1) {
        present.setImage(assets.image`present2`)
    }
    present.setPosition(x_pos, y_pos)
    if (randint(1, 5) == 1) {
        present.setImage(assets.image`special present`)
    }
}
function generate_presents () {
    x_pos = 8
    y_pos = 5
    for (let index = 0; index < 5; index++) {
        for (let index = 0; index < 10; index++) {
            make_present(x_pos, y_pos)
            x_pos += 16
        }
        x_pos = 8
        y_pos += 9
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    power_up_active = true
    sprites.destroy(otherSprite)
    pause(5000)
    music.play(music.melodyPlayable(music.powerDown), music.PlaybackMode.UntilDone)
    power_up_active = false
})
function setup_ball (ball: Sprite) {
    ball.setBounceOnWall(true)
    ball.setPosition(80, 100)
    spriteutils.setVelocityAtAngle(ball, randint(-2.1, -0.6), 75)
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    if (sprites.allOfKind(SpriteKind.Projectile).length < 1) {
        game.gameOver(false)
    }
})
let y_pos = 0
let x_pos = 0
let present: Sprite = null
let height = 0
let y_dif = 0
let ball: Sprite = null
let power_up: Sprite = null
let power_up_active = false
let game_over_hitbox: Sprite = null
let paddle: Sprite = null
paddle = sprites.create(assets.image`paddle`, SpriteKind.Player)
game_over_hitbox = sprites.create(assets.image`game over hitbox`, SpriteKind.Enemy)
power_up_active = false
on_start()
game.onUpdate(function () {
    ball = sprites.allOfKind(SpriteKind.Projectile)[0]
    if (power_up_active) {
        paddle.x = ball.x
    }
})
