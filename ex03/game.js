// 게임 캔버스와 컨텍스트 설정
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 게임 상태 변수들
let gameRunning = false;
let gamePaused = false;
let gameStarted = false;
let score = 0;
let lives = 3;
let level = 1;
let gameLoop;
let titleScreen = true;

// 플레이어 설정
const player = {
    x: (canvas.width - 600) / 2 + 600 / 2 - 20, // 600px 게임 영역 중앙 정렬
    y: canvas.height - 100, // 하단에서 더 위로
    width: 40, // 크기를 조금 작게 변경
    height: 40, // 크기를 조금 작게 변경
    speed: 4, // 속도를 약간 줄임
    color: '#00ff00' // 전체 초록색으로 변경
};

// 총알 배열
let bullets = [];
const bulletSpeed = 8;
const bulletSize = 4;

// 적 배열
let enemies = [];
const enemySpeed = 0.5; // 적들의 속도를 더 빠르게 증가
const enemySize = 40;

// 보스 설정
let boss = null;
let bossHealth = 0;
let bossMaxHealth = 0;
let bossPhase = 0;
let bossAttackTimer = 0;
let bossAttackPattern = 0;

// 파워업 배열
let powerUps = [];
const powerUpSize = 20;

// 폭발 효과 배열
let explosions = [];

// 보스 총알 배열
let bossBullets = [];

// 키보드 입력 상태
const keys = {};

// 터치 컨트롤 상태
let joystickActive = false;
let joystickCenter = { x: 0, y: 0 };
let joystickKnob = { x: 0, y: 0 };
let joystickRadius = 25;

// 게임 초기화
function initGame() {
    score = 0;
    lives = 3;
    level = 1;
    bullets = [];
    enemies = [];
    powerUps = [];
    explosions = [];
    bossBullets = [];
    boss = null;
    bossHealth = 0;
    bossMaxHealth = 0;
    bossPhase = 0;
    bossAttackTimer = 0;
    bossAttackPattern = 0;
    
    // 플레이어 위치 초기화 (600px 게임 영역 중앙, 하단에서 더 위)
    const gameAreaWidth = 600;
    const gameAreaOffset = (canvas.width - gameAreaWidth) / 2;
    player.x = gameAreaOffset + gameAreaWidth / 2 - player.width / 2;
    player.y = canvas.height - 100;
    
    updateUI();
    spawnEnemies();
    titleScreen = false;
}

// 적 생성
function spawnEnemies() {
    const rows = 2 + Math.floor(level / 4); // 3에서 2로 줄임, 레벨당 증가도 줄임
    const cols = 4 + Math.floor(level / 3); // 5에서 4로 줄임, 더 좁은 화면에 맞춤
    const spacing = 70; // 간격을 줄여서 적들이 더 좁게 분포
    
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const enemyType = Math.random();
                         let enemy = {
                 x: col * spacing + 30,
                 y: row * spacing + 50,
                width: enemySize,
                height: enemySize,
                health: 1,
                speed: enemySpeed * (1 + level * 0.02), // 레벨당 속도 증가를 더 줄임 (0.05에서 0.02로)
                pattern: 'basic',
                attackTimer: 0,
                direction: 1, // 1: 아래로, -1: 위로
                zigzagOffset: 0
            };
            
            if (enemyType < 0.2) {
                // 기본 적 (파란색) - 대각선 하강 후 위로 전환, 유도 미사일
                enemy.color = '#0066cc';
                enemy.pattern = 'basic';
                enemy.health = 1;
                enemy.score = 10;
                enemy.attackTimer = Math.random() * 120; // 1-2초 후 공격
            } else if (enemyType < 0.4) {
                // 빠른 적 (주황색) - 직선 빠른 하강, 총알 발사
                enemy.color = '#ff8c00';
                enemy.pattern = 'fast';
                enemy.speed *= 1.5; // 속도 증가
                enemy.health = 1;
                enemy.score = 20;
                enemy.attackTimer = Math.random() * 90; // 1.5초마다 공격
            } else if (enemyType < 0.6) {
                // 큰 적 (보라색) - 3방향 총알 발사
                enemy.color = '#8a2be2';
                enemy.pattern = 'shooter';
                enemy.width = enemySize * 1.5;
                enemy.height = enemySize * 1.5;
                enemy.health = 3;
                enemy.score = 30;
                enemy.attackTimer = Math.random() * 90; // 1.5초마다 공격
            } else if (enemyType < 0.8) {
                // 지그재그 적 (청록색) - 좌우 지그재그, 총알 발사
                enemy.color = '#40e0d0';
                enemy.pattern = 'zigzag';
                enemy.health = 1;
                enemy.score = 25;
                enemy.zigzagOffset = Math.random() * Math.PI * 2;
                enemy.attackTimer = Math.random() * 120; // 2초마다 공격
            } else {
                // 폭탄 적 (갈색 원형) - 8방향 폭발
                enemy.color = '#8b4513';
                enemy.pattern = 'bomber';
                enemy.health = 1;
                enemy.score = 40;
                enemy.attackTimer = 120; // 2초 후 폭발
            }
            
            enemies.push(enemy);
        }
    }
}

// 보스 생성
function spawnBoss() {
    boss = {
        x: canvas.width / 2 - 150,
        y: 30,
        width: 300, // 적들 중에서 제일 크게 변경
        height: 200, // 적들 중에서 제일 크게 변경
        color: '#ff0000', // 보스만 붉은색으로 변경
        health: 20,
        maxHealth: 20,
        phase: 1,
        attackTimer: 0,
        attackPattern: 0,
        direction: 1, // 좌우 이동 방향
        moveTimer: 0,
        score: 200
    };
    bossHealth = boss.health;
    bossMaxHealth = boss.health;
    bossPhase = 1;
    bossAttackTimer = 0;
    bossAttackPattern = 0;
    updateUI();
}

// 파워업 생성
function spawnPowerUp() {
    if (Math.random() < 0.01) { // 1% 확률로 파워업 생성
        powerUps.push({
            x: Math.random() * (canvas.width - powerUpSize),
            y: 0,
            width: powerUpSize,
            height: powerUpSize,
            type: Math.random() < 0.5 ? 'health' : 'speed',
            color: Math.random() < 0.5 ? '#ff6b6b' : '#4ecdc4'
        });
    }
}

// 총알 발사
function shoot() {
    bullets.push({
        x: player.x + player.width / 2 - bulletSize / 2,
        y: player.y,
        width: bulletSize,
        height: bulletSize,
        color: '#ffd700',
        speed: bulletSpeed
    });
}

// 폭발 효과 생성
function createExplosion(x, y, size = 30) {
    for (let i = 0; i < 15; i++) {
        explosions.push({
            x: x + Math.random() * size - size/2,
            y: y + Math.random() * size - size/2,
            size: Math.random() * 8 + 4,
            life: 30,
            maxLife: 30,
            color: `hsl(${Math.random() * 60 + 15}, 100%, 50%)`
        });
    }
}

// 적 공격 패턴
function enemyAttack(enemy) {
    switch (enemy.pattern) {
        case 'basic':
            if (enemy.direction === -1) { // 위로 올라갈 때만 공격
                // 유도 미사일 발사
                const dx = player.x - enemy.x;
                const dy = player.y - enemy.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                bossBullets.push({
                    x: enemy.x + enemy.width / 2,
                    y: enemy.y + enemy.height,
                    vx: (dx / dist) * 2,
                    vy: (dy / dist) * 2,
                    width: 6,
                    height: 6,
                    color: '#ff6666',
                    updateTimer: 0,
                    isHoming: true
                });
            }
            break;
        case 'shooter':
            // 3방향 총알 발사
            for (let i = -1; i <= 1; i++) {
                bossBullets.push({
                    x: enemy.x + enemy.width / 2,
                    y: enemy.y + enemy.height,
                    vx: i * 2,
                    vy: 3,
                    width: 5,
                    height: 5,
                    color: '#da70d6'
                });
            }
            break;
        case 'bomber':
            // 8방향 폭발
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI * 2) / 8;
                bossBullets.push({
                    x: enemy.x + enemy.width / 2,
                    y: enemy.y + enemy.height,
                    vx: Math.cos(angle) * 4,
                    vy: Math.sin(angle) * 4,
                    width: 7,
                    height: 7,
                    color: '#cd853f'
                });
            }
            break;
    }
}

// 보스 공격 패턴
function bossAttack() {
    if (!boss) return;
    
    bossAttackTimer++;
    boss.moveTimer++;
    
         // 보스 좌우 이동
     if (boss.moveTimer > 120) { // 2초마다 방향 전환
         boss.moveTimer = 0;
         boss.direction *= -1;
     }
     
     if (boss.direction === 1) {
         boss.x += 0.8;
         if (boss.x > canvas.width - boss.width) boss.direction = -1;
     } else {
         boss.x -= 0.8;
         if (boss.x < 0) boss.direction = 1;
     }
    
    if (bossAttackTimer > 60) { // 1초마다 공격
        bossAttackTimer = 0;
        bossAttackPattern = (bossAttackPattern + 1) % 4;
        
        switch (bossAttackPattern) {
            case 0: // 원형 총알
                for (let i = 0; i < 8; i++) {
                    const angle = (i * Math.PI * 2) / 8;
                    bossBullets.push({
                        x: boss.x + boss.width / 2,
                        y: boss.y + boss.height,
                        vx: Math.cos(angle) * 3,
                        vy: Math.sin(angle) * 3,
                        width: 8,
                        height: 8,
                        color: '#ff0000'
                    });
                }
                break;
            case 1: // 직선 총알
                for (let i = 0; i < 5; i++) {
                    bossBullets.push({
                        x: boss.x + boss.width / 2 + (i - 2) * 20,
                        y: boss.y + boss.height,
                        vx: 0,
                        vy: 4,
                        width: 6,
                        height: 6,
                        color: '#ff4444'
                    });
                }
                break;
            case 2: // 추적 총알
                const dx = player.x - boss.x;
                const dy = player.y - boss.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                bossBullets.push({
                    x: boss.x + boss.width / 2,
                    y: boss.y + boss.height,
                    vx: (dx / dist) * 2,
                    vy: (dy / dist) * 2,
                    width: 10,
                    height: 10,
                    color: '#ff8800'
                });
                break;
            case 3: // 스프레드 총알
                for (let i = -2; i <= 2; i++) {
                    bossBullets.push({
                        x: boss.x + boss.width / 2,
                        y: boss.y + boss.height,
                        vx: i * 1.5,
                        vy: 3,
                        width: 6,
                        height: 6,
                        color: '#ff0066'
                    });
                }
                break;
        }
    }
}

// 충돌 감지 (더 정확한 충돌 박스)
function checkCollision(rect1, rect2) {
    // 충돌 박스를 약간 줄여서 더 정확하게 감지
    const margin = 5;
    return rect1.x + margin < rect2.x + rect2.width - margin &&
           rect1.x + rect1.width - margin > rect2.x + margin &&
           rect1.y + margin < rect2.y + rect2.height - margin &&
           rect1.y + rect1.height - margin > rect2.y + margin;
}

// 게임 업데이트
function updateGame() {
    if (!gameRunning || gamePaused || titleScreen) return;
    
    // 플레이어 이동 (600px 가로 영역 내에서만 이동)
    const gameAreaWidth = 600; // 실제 게임 영역 가로 크기
    const gameAreaOffset = (canvas.width - gameAreaWidth) / 2; // 좌우 여백
    
    if (keys['ArrowLeft'] && player.x > gameAreaOffset + 10) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] && player.x < gameAreaOffset + gameAreaWidth - player.width - 10) {
        player.x += player.speed;
    }
    if (keys['ArrowUp'] && player.y > 10) {
        player.y -= player.speed;
    }
    if (keys['ArrowDown'] && player.y < canvas.height - player.height - 10) {
        player.y += player.speed;
    }
    
    // 총알 이동
    bullets.forEach((bullet, index) => {
        bullet.y -= bullet.speed;
        if (bullet.y < 0) {
            bullets.splice(index, 1);
        }
    });
    
    // 보스 총알 이동
    bossBullets.forEach((bullet, index) => {
        // 유도 미사일 방향 업데이트 (20프레임마다)
        if (bullet.isHoming) {
            bullet.updateTimer++;
            if (bullet.updateTimer >= 20) {
                bullet.updateTimer = 0;
                const dx = player.x - bullet.x;
                const dy = player.y - bullet.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist > 0) {
                    // 부드러운 방향 전환 (급격한 꺾임 방지)
                    const targetVx = (dx / dist) * 2;
                    const targetVy = (dy / dist) * 2;
                    bullet.vx = bullet.vx * 0.7 + targetVx * 0.3;
                    bullet.vy = bullet.vy * 0.7 + targetVy * 0.3;
                }
            }
        }
        
        bullet.x += bullet.vx;
        bullet.y += bullet.vy;
        if (bullet.x < 0 || bullet.x > canvas.width || bullet.y < 0 || bullet.y > canvas.height) {
            bossBullets.splice(index, 1);
        }
    });
    
    // 적 이동 (패턴별)
    enemies.forEach((enemy, index) => {
        enemy.attackTimer++;
        
        switch (enemy.pattern) {
                         case 'basic':
                 if (enemy.attackTimer > 120) { // 2초 후 방향 전환
                     enemy.direction = -1;
                 }
                 enemy.y += enemy.speed * enemy.direction;
                 enemy.x += Math.sin(enemy.y * 0.01) * 1; // 대각선 움직임을 줄임
                
                // 위로 올라갈 때 공격
                if (enemy.direction === -1 && enemy.attackTimer % 60 === 0) {
                    enemyAttack(enemy);
                }
                break;
                
            case 'fast':
                enemy.y += enemy.speed;
                // 1.5초마다 공격
                if (enemy.attackTimer % 90 === 0) {
                    enemyAttack(enemy);
                }
                break;
                
            case 'shooter':
                enemy.y += enemy.speed * 0.7;
                // 1.5초마다 공격
                if (enemy.attackTimer % 90 === 0) {
                    enemyAttack(enemy);
                }
                break;
                
                         case 'zigzag':
                 enemy.y += enemy.speed * 0.8;
                 enemy.x += Math.sin(enemy.y * 0.03 + enemy.zigzagOffset) * 2;
                 // 2초마다 공격
                 if (enemy.attackTimer % 120 === 0) {
                     enemyAttack(enemy);
                 }
                 break;
                
            case 'bomber':
                enemy.y += enemy.speed * 0.6;
                // 2초 후 폭발
                if (enemy.attackTimer >= 120) {
                    enemyAttack(enemy);
                    enemies.splice(index, 1);
                    createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2, 50);
                }
                break;
        }
        
        // 화면 밖으로 나가면 제거
        if (enemy.y > canvas.height + 50 || enemy.y < -enemy.height || 
            enemy.x < -enemy.width || enemy.x > canvas.width) {
            enemies.splice(index, 1);
            // 화면 하단을 통과할 때는 생명을 줄이지 않음 (더 관대하게)
            // if (enemy.y > canvas.height) {
            //     lives--;
            //     updateUI();
            // }
        }
    });
    
    // 보스 업데이트
    if (boss) {
        bossAttack();
        
        // 보스 페이즈 체크
        if (bossHealth < bossMaxHealth * 0.5 && bossPhase === 1) {
            bossPhase = 2;
            boss.color = '#ff6600'; // 주황색으로 변경
            boss.attackTimer = 0;
        }
        if (bossHealth < bossMaxHealth * 0.2 && bossPhase === 2) {
            bossPhase = 3;
            boss.color = '#cc0000'; // 진한 붉은색으로 변경
            boss.attackTimer = 0;
        }
    }
    
    // 파워업 이동
    powerUps.forEach((powerUp, index) => {
        powerUp.y += 2;
        if (powerUp.y > canvas.height) {
            powerUps.splice(index, 1);
        }
    });
    
    // 총알과 적 충돌 감지
    bullets.forEach((bullet, bulletIndex) => {
        enemies.forEach((enemy, enemyIndex) => {
            if (checkCollision(bullet, enemy)) {
                enemy.health--;
                bullets.splice(bulletIndex, 1);
                createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2, 20);
                
                if (enemy.health <= 0) {
                    enemies.splice(enemyIndex, 1);
                    score += enemy.score * level;
                    createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2, 40);
                    updateUI();
                }
            }
        });
        
        // 총알과 보스 충돌 감지
        if (boss && checkCollision(bullet, boss)) {
            bossHealth--;
            bullets.splice(bulletIndex, 1);
            createExplosion(bullet.x, bullet.y, 15);
            
            if (bossHealth <= 0) {
                // 보스 점수 추가
                score += boss.score * level;
                
                // 보스 폭발 효과
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        createExplosion(
                            boss.x + Math.random() * boss.width,
                            boss.y + Math.random() * boss.height,
                            60
                        );
                    }, i * 100);
                }
                
                setTimeout(() => {
                    boss = null;
                    gameClear();
                }, 600);
            }
            updateUI();
        }
    });
    
    // 플레이어와 적 충돌 감지
    enemies.forEach((enemy, index) => {
        if (checkCollision(player, enemy)) {
            console.log('플레이어와 적 충돌! 적 패턴:', enemy.pattern, '적 위치:', enemy.x, enemy.y);
            enemies.splice(index, 1);
            lives--;
            createExplosion(player.x + player.width/2, player.y + player.height/2, 30);
            updateUI();
        }
    });
    
    // 플레이어와 보스 총알 충돌 감지
    bossBullets.forEach((bullet, index) => {
        if (checkCollision(player, bullet)) {
            console.log('플레이어와 보스 총알 충돌! 총알 위치:', bullet.x, bullet.y);
            bossBullets.splice(index, 1);
            lives--;
            createExplosion(player.x + player.width/2, player.y + player.height/2, 25);
            updateUI();
        }
    });
    
    // 플레이어와 파워업 충돌 감지
    powerUps.forEach((powerUp, index) => {
        if (checkCollision(player, powerUp)) {
            if (powerUp.type === 'health') {
                lives = Math.min(lives + 1, 5);
            } else if (powerUp.type === 'speed') {
                player.speed = Math.min(player.speed + 1, 10);
                setTimeout(() => {
                    player.speed = 5;
                }, 5000);
            }
            powerUps.splice(index, 1);
            updateUI();
        }
    });
    
    // 파워업 생성
    spawnPowerUp();
    
    // 폭발 효과 업데이트
    explosions.forEach((explosion, index) => {
        explosion.life--;
        if (explosion.life <= 0) {
            explosions.splice(index, 1);
        }
    });
    
    // 레벨 업 체크
    if (enemies.length === 0 && !boss) {
        if (level % 5 === 0) {
            // 보스 레벨
            spawnBoss();
        } else {
            level++;
            updateUI();
            spawnEnemies();
        }
    }
    
    // 게임 오버 체크
    if (lives <= 0) {
        gameOver();
    }
}

// 게임 렌더링
function renderGame() {
    // 배경 지우기
    ctx.fillStyle = '#000428';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 별 배경 그리기
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 100; i++) {
        const x = (i * 37) % canvas.width;
        const y = (i * 73) % canvas.height;
        const size = Math.random() * 2 + 1;
        ctx.fillRect(x, y, size, size);
    }
    
    // 타이틀 화면일 때는 플레이어와 적을 그리지 않음
    if (titleScreen) {
        return;
    }
    
    // 플레이어 그리기 (전체 초록색 삼각형)
    ctx.fillStyle = player.color;
    
    // 플레이어를 삼각형으로 그리기 (아래쪽이 뾰족한 삼각형)
    ctx.beginPath();
    ctx.moveTo(player.x + player.width / 2, player.y); // 상단 중앙
    ctx.lineTo(player.x + 5, player.y + player.height - 5); // 좌측 하단 (약간 안쪽)
    ctx.lineTo(player.x + player.width - 5, player.y + player.height - 5); // 우측 하단 (약간 안쪽)
    ctx.closePath();
    ctx.fill();
    
    // 총알 그리기
    bullets.forEach(bullet => {
        ctx.fillStyle = bullet.color;
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    });
    
    // 적 그리기 (단일 색상 세모)
    enemies.forEach(enemy => {
        ctx.fillStyle = enemy.color;
        
        // 적을 세모로 그리기 (위쪽이 뾰족한 세모)
        ctx.beginPath();
        ctx.moveTo(enemy.x + enemy.width / 2, enemy.y + enemy.height); // 하단 중앙
        ctx.lineTo(enemy.x, enemy.y); // 좌측 상단
        ctx.lineTo(enemy.x + enemy.width, enemy.y); // 우측 상단
        ctx.closePath();
        ctx.fill();
    });
    
    // 파워업 그리기
    powerUps.forEach(powerUp => {
        ctx.fillStyle = powerUp.color;
        ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
        
                 // 파워업 심볼
         ctx.fillStyle = '#ffffff';
         ctx.font = '12px Arial';
         ctx.textAlign = 'center';
         ctx.fillText(powerUp.type === 'health' ? '❤️' : '⚡', 
                     powerUp.x + powerUp.width/2, 
                     powerUp.y + powerUp.height/2 + 4);
    });
    
         // 보스 그리기 (붉은색 동그라미)
     if (boss) {
         // 보스 몸체 (큰 붉은색 원)
         ctx.fillStyle = boss.color;
         ctx.beginPath();
         ctx.arc(boss.x + boss.width/2, boss.y + boss.height/2, boss.width/2, 0, Math.PI * 2);
         ctx.fill();
         
         // 보스 체력바
         const healthBarWidth = 180;
         const healthBarHeight = 12;
         const healthPercentage = bossHealth / bossMaxHealth;
         
         ctx.fillStyle = '#333';
         ctx.fillRect(boss.x + 30, boss.y + 8, healthBarWidth, healthBarHeight);
         ctx.fillStyle = '#ff0000';
         ctx.fillRect(boss.x + 30, boss.y + 8, healthBarWidth * healthPercentage, healthBarHeight);
         
         // 보스 페이즈 표시
         ctx.fillStyle = '#ffff00';
         ctx.font = '16px Arial';
         ctx.textAlign = 'center';
         ctx.fillText(`Phase ${bossPhase}`, boss.x + boss.width/2, boss.y - 5);
     }
    
    // 보스 총알 그리기
    bossBullets.forEach(bullet => {
        ctx.fillStyle = bullet.color;
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    });
    
    // 폭발 효과 그리기
    explosions.forEach(explosion => {
        const alpha = explosion.life / explosion.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = explosion.color;
        ctx.fillRect(explosion.x, explosion.y, explosion.size, explosion.size);
        ctx.globalAlpha = 1;
    });
}

// UI 업데이트
function updateUI() {
    document.getElementById('score').textContent = score;
    
    // 생명을 하트 이모지만 표시
    const hearts = '❤️'.repeat(lives);
    document.getElementById('lives').textContent = hearts;
    
    document.getElementById('level').textContent = level;
    
    // 보스 체력 UI 업데이트
    if (boss) {
        document.getElementById('bossHealth').style.display = 'block';
        const healthPercentage = Math.round((bossHealth / bossMaxHealth) * 100);
        document.getElementById('bossHealthBar').textContent = `${healthPercentage}%`;
    } else {
        document.getElementById('bossHealth').style.display = 'none';
    }
}

// 게임 오버
function gameOver() {
    gameRunning = false;
    gameStarted = false;
    clearInterval(gameLoop);
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').style.display = 'block';
}

// 게임 클리어
function gameClear() {
    gameRunning = false;
    gameStarted = false;
    clearInterval(gameLoop);
    document.getElementById('clearScore').textContent = score;
    document.getElementById('gameClear').style.display = 'block';
}

// 게임 시작
function startGame() {
    if (!gameRunning) {
        initGame();
        gameRunning = true;
        gameStarted = true;
        gamePaused = false;
        document.getElementById('startBtn').style.display = 'none';
        document.getElementById('pauseBtn').style.display = 'inline-block';
        document.getElementById('gameOver').style.display = 'none';
        document.getElementById('gameClear').style.display = 'none';
        
        gameLoop = setInterval(() => {
            updateGame();
            renderGame();
        }, 1000 / 60); // 60 FPS
    }
}

// 게임 일시정지/재개
function togglePause() {
    if (gameRunning) {
        gamePaused = !gamePaused;
        document.getElementById('pauseBtn').textContent = gamePaused ? '계속하기' : '일시정지';
    }
}

// 게임 재시작
function restartGame() {
    document.getElementById('gameOver').style.display = 'none';
    document.getElementById('gameClear').style.display = 'none';
    titleScreen = true;
    startGame();
}

// 키보드 이벤트 리스너
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    // 타이틀 화면에서 스페이스바로 게임 시작
    if (e.key === ' ' && titleScreen && !gameRunning) {
        e.preventDefault();
        startGame();
    }
    
    // 게임 중 스페이스바로 총알 발사
    if (e.key === ' ' && gameRunning && !gamePaused && gameStarted) {
        e.preventDefault();
        shoot();
    }
    
         // 게임 오버/클리어 화면에서 R키로 재시작
     if (e.key === 'r' || e.key === 'R') {
         if (!gameRunning && (document.getElementById('gameOver').style.display === 'block' || 
                              document.getElementById('gameClear').style.display === 'block')) {
             restartGame();
         }
     }
     
     // Q키로 게임 종료
     if (e.key === 'q' || e.key === 'Q') {
         if (gameRunning || titleScreen) {
             gameRunning = false;
             gameStarted = false;
             titleScreen = true;
             clearInterval(gameLoop);
             
             // 모든 화면 숨기기
             document.getElementById('gameOver').style.display = 'none';
             document.getElementById('gameClear').style.display = 'none';
             document.getElementById('startBtn').style.display = 'inline-block';
             document.getElementById('pauseBtn').style.display = 'none';
             
             // 게임 초기화
             initGame();
             renderGame();
         }
     }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// 버튼 이벤트 리스너
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('pauseBtn').addEventListener('click', togglePause);
document.getElementById('restartBtn').addEventListener('click', restartGame);

// 터치 컨트롤 초기화
function initTouchControls() {
    const joystickElement = document.getElementById('joystick');
    const joystickKnobElement = document.getElementById('joystickKnob');
    const fireButton = document.getElementById('fireButton');
    
    if (!joystickElement || !joystickKnobElement || !fireButton) return;
    
    // 조이스틱 중심점 계산
    const joystickRect = joystickElement.getBoundingClientRect();
    joystickCenter.x = joystickRect.left + joystickRect.width / 2;
    joystickCenter.y = joystickRect.top + joystickRect.height / 2;
    joystickKnob.x = joystickCenter.x;
    joystickKnob.y = joystickCenter.y;
    
    // 조이스틱 터치 이벤트
    joystickElement.addEventListener('touchstart', handleJoystickStart);
    joystickElement.addEventListener('touchmove', handleJoystickMove);
    joystickElement.addEventListener('touchend', handleJoystickEnd);
    
    // 발사 버튼 터치 이벤트
    fireButton.addEventListener('touchstart', handleFireButton);
    fireButton.addEventListener('click', handleFireButton);
    
    // 마우스 이벤트 (데스크톱 테스트용)
    joystickElement.addEventListener('mousedown', handleJoystickStart);
    document.addEventListener('mousemove', handleJoystickMove);
    document.addEventListener('mouseup', handleJoystickEnd);
}

// 조이스틱 터치 시작
function handleJoystickStart(e) {
    e.preventDefault();
    joystickActive = true;
    updateJoystickPosition(e);
}

// 조이스틱 터치 이동
function handleJoystickMove(e) {
    e.preventDefault();
    if (joystickActive) {
        updateJoystickPosition(e);
    }
}

// 조이스틱 터치 종료
function handleJoystickEnd(e) {
    e.preventDefault();
    joystickActive = false;
    // 조이스틱을 중앙으로 리셋
    joystickKnob.x = joystickCenter.x;
    joystickKnob.y = joystickCenter.y;
    updateJoystickVisual();
    // 모든 키 리셋
    keys['ArrowUp'] = false;
    keys['ArrowDown'] = false;
    keys['ArrowLeft'] = false;
    keys['ArrowRight'] = false;
}

// 조이스틱 위치 업데이트
function updateJoystickPosition(e) {
    const touch = e.touches ? e.touches[0] : e;
    const touchX = touch.clientX;
    const touchY = touch.clientY;
    
    const deltaX = touchX - joystickCenter.x;
    const deltaY = touchY - joystickCenter.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance <= joystickRadius) {
        joystickKnob.x = touchX;
        joystickKnob.y = touchY;
    } else {
        const angle = Math.atan2(deltaY, deltaX);
        joystickKnob.x = joystickCenter.x + Math.cos(angle) * joystickRadius;
        joystickKnob.y = joystickCenter.y + Math.sin(angle) * joystickRadius;
    }
    
    updateJoystickVisual();
    updateJoystickKeys();
}

// 조이스틱 시각적 업데이트
function updateJoystickVisual() {
    const joystickKnobElement = document.getElementById('joystickKnob');
    if (joystickKnobElement) {
        const joystickElement = document.getElementById('joystick');
        const joystickRect = joystickElement.getBoundingClientRect();
        const knobX = joystickKnob.x - joystickRect.left;
        const knobY = joystickKnob.y - joystickRect.top;
        
        joystickKnobElement.style.transform = `translate(${knobX - 15}px, ${knobY - 15}px)`;
    }
}

// 조이스틱 키 업데이트
function updateJoystickKeys() {
    const deltaX = joystickKnob.x - joystickCenter.x;
    const deltaY = joystickKnob.y - joystickCenter.y;
    const threshold = 10; // 민감도
    
    keys['ArrowLeft'] = deltaX < -threshold;
    keys['ArrowRight'] = deltaX > threshold;
    keys['ArrowUp'] = deltaY < -threshold;
    keys['ArrowDown'] = deltaY > threshold;
}

// 발사 버튼 처리
function handleFireButton(e) {
    e.preventDefault();
    if (gameRunning && !gamePaused && gameStarted) {
        shoot();
    }
}

// 초기 게임 렌더링
renderGame();

// 터치 컨트롤 초기화
initTouchControls();
