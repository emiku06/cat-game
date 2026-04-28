scene("game1", () => {
    setBackground("#346F48");
    let score = 0;
    let gravity = 900;
    let time = 10;
    let isOver = false;
    let isShowing = false;
    let gameStarted = false;
    let count = 3;
    
    const scoreL = add([
        text(score),
        pos(200, 100)
    ]);
    
    const timeL = add([
        text(time),
        pos(200, 65)
    ])
    
    setGravity(gravity);

    const ground = add([
        rect(width(), 5),
        pos(0, height()),
        area(),
        body({ isStatic: true }),
        color("#C68058"),
    ]);

    const player = add([
        sprite("cat"),
        pos(width() / 2, 455),
        area(),
        body(),
    ]);

    function fallinApples() {
        if(isOver) return;
        const apple = add([
            sprite("apple"),
            body(),
            area(),
            pos(rand(150, width() - 200), 0),
            scale(1),
            "apple"
        ]);


        wait(rand(0.5, 2), () => {
            if(time >2) fallinApples();
        })
    }

    player.onCollide("apple", (apple) => {
        score++;
        scoreL.text = score;
        destroy(apple);
    });



    onUpdate(() => {
        if (time <= 0) {
            //Snd.stop();
            isOver = true;
            if(isOver && !isShowing){
                GameOver(score)
            }
            
            return;
            
            //go("over", score);
        }
        
        time -= dt();
        timeL.text = Math.ceil(time);
        gravity += 5 * dt();
        setGravity(gravity);
    });
    
    fallinApples();

    function GameOver(score){
                add([
                    rect(540, 325, {radius: 700}),
                    pos(center()),
                    anchor("center"),
                    color("#9CB295"),
                    "ui"
                ]);

                add([
                    text("\t\t\t\tTimes Up! \n Your score is " + score),
                    pos(width() / 2 , height() / 2 - 25),
                    anchor("center"),
                    "ui"

                ]);

                add([
                    rect(150, 50, { radius: 20 }),
                    pos(width() / 2 + 25, height() / 2 + 30),
                    area(),
                    color("#3A606E"),
                    "back",
                    "ui"
                ]);
                add([
                    rect(150, 50, { radius: 20 }),
                    pos(width() / 2 - 165, height() / 2 + 30),
                    area(),
                    color("#3A606E"),
                    "replay",
                    "ui"
                ]);

                add([
                    text("Back to lobby", { size: 18 }),
                    pos(width() / 2 + 35, height() / 2 + 45),
                    "ui"
                ]);

                add([
                    text("Play again", { size: 18 }),
                    pos(width() / 2 - 140, height() / 2 + 45),
                    "ui"
                ]);
                isShowing = true;
    }

    ground.onCollide("apple", (apple) => {
        destroy(apple);
    });

    onClick("replay", () => {
        go("game1");
    });

    onClick("back", () => {
        go("lobby");
    });


    

    onKeyDown("right", () => {
        if (player.pos.x < width() - player.width - 150)
            player.move(550, 0);
    });

    onKeyDown("left", () => {
        if (player.pos.x > 150)
            player.move(-550, 0);
    });


});

scene("lobby", () => {
    setBackground("#A5E4F2");
    setGravity(1300);
     const but = add([
        circle(35),
        area(),
        color("#346F48"),
        
        pos(width() - 200, height() - 560),
        "button"
    ]);
    
    const player1 = add([
        sprite("catL"),
        pos(width() / 2, 455),
        body(),
        area(),
        scale(0.65)
    ]);
    const ground = add([
        rect(width(), 10),
        pos(0, height() - 10),
        area(),
        body({ isStatic: true }),
        color("#346F48")
    ]);

    add([
        rect(480, 20),
        pos(0, height() - 150),
        area(), body({ isStatic: true }),
        color("#346F48")
    ]);

    add([
        rect(300, 20),
        pos(width() - 300, height() - 250),
        area(), body({ isStatic: true }),
        color("#346F48")
    ]);

    add([
        rect(420, 20),
        pos(0, height() - 350),
        area(), body({ isStatic: true }),
        color("#346F48")
    ]);

    add([
        rect(700, 20),
        pos(width() - 700, height() - 500),
        area(), body({ isStatic: true }),
        color("#346F48")
    ]);

   

    onKeyDown("right", () => {
        if (player1.pos.x < width() - player1.width - 20){
            player1.move(550, 0);
            player1.flipX = true;
        }
    });

    player1.onCollide("button", () => {
        GameStart()
    });


    function GameStart() {
        add([
            rect(540, 325, { radius: 700 }),
            pos(center()),
            anchor("center"),
            color("#9CB295"),
            "ui"
        ]);

        add([
            text("Do you wish to play?"),
            pos(width() / 2, height() / 2 - 25),
            anchor("center"),
            "ui"

        ]);

        add([
            rect(150, 50, { radius: 20 }),
            pos(width() / 2 + 25, height() / 2 + 30),
            area(),
            color("#3A606E"),
            "no",
            "ui"
        ]);
        add([
            rect(150, 50, { radius: 20 }),
            pos(width() / 2 - 165, height() / 2 + 30),
            area(),
            color("#3A606E"),
            "go",
            "ui"
        ]);

        add([
            text("No, I don't!", { size: 20 }),
            pos(width() / 2 + 35, height() / 2 + 45),
            "ui"
        ]);

        add([
            text("Yes, i want", { size: 20 }),
            pos(width() / 2 - 150, height() / 2 + 45),
            "ui"
        ]);
    }

    onClick("go", () => go("game1"));
    onClick("no", () => go("lobby"));

    onKeyDown("left", () => {
        if (player1.pos.x > 0 +100){
            player1.move(-550, 0);
            player1.flipX = false;
        }
    });

    onKeyPress("space", () => {
        if (player1.isGrounded()) {player1.jump();}
    });


})


go("lobby")

