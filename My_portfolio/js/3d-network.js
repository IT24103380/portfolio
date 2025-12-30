// Clean Network - Just Lines & Nodes (No Triangles)
class Node3D {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
    }
}

class Network3D {
    constructor() {
        this.canvas = document.getElementById('network-canvas');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.numNodes = 40;
        this.maxDistance = 150;

        this.init();
        this.animate();
        this.setupEvents();
    }

    init() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        for (let i = 0; i < this.numNodes; i++) {
            this.nodes.push(new Node3D(this.canvas));
        }
    }

    setupEvents() {
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }

    drawLine(n1, n2, distance) {
        const opacity = (1 - distance / this.maxDistance) * 0.5;

        this.ctx.strokeStyle = `rgba(0, 217, 255, ${opacity})`;
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(n1.x, n1.y);
        this.ctx.lineTo(n2.x, n2.y);
        this.ctx.stroke();
    }

    drawNode(node) {
        this.ctx.fillStyle = 'rgba(0, 217, 255, 0.8)';
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = 'rgba(0, 217, 255, 0.6)';
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update nodes
        this.nodes.forEach(node => node.update());

        // Draw connections
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dx = this.nodes[i].x - this.nodes[j].x;
                const dy = this.nodes[i].y - this.nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.maxDistance) {
                    this.drawLine(this.nodes[i], this.nodes[j], distance);
                }
            }
        }

        // Draw nodes on top
        this.nodes.forEach(node => this.drawNode(node));

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new Network3D());
} else {
    new Network3D();
}