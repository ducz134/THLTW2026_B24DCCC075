const choices = ["Kéo", "Búa", "Bao"];
let history = [];

function play(userChoice) {
    // Máy tính chọn ngẫu nhiên
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    // So sánh kết quả
    if (userChoice === computerChoice) {
        result = "Hòa";
    } else if (
        (userChoice === "Kéo" && computerChoice === "Bao") ||
        (userChoice === "Búa" && computerChoice === "Kéo") ||
        (userChoice === "Bao" && computerChoice === "Búa")
    ) {
        result = "Thắng";
    } else {
        result = "Thua";
    }

    // Lưu vào lịch sử
    const gameResult = {
        user: userChoice,
        computer: computerChoice,
        outcome: result,
        time: new Date().toLocaleTimeString()
    };
    history.push(gameResult);

    // Hiển thị kết quả (Bạn có thể sửa để hiển thị lên giao diện HTML)
    console.log(`Bạn chọn: ${userChoice} | Máy chọn: ${computerChoice} => Kết quả: ${result}`);
    console.log("Lịch sử các ván đấu:", history);
    
    return gameResult;
}

// Chạy thử
play("Búa");