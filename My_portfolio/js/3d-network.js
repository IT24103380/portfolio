// Simple 3D Network - Clean and Tidy
class Node3D {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 100 - 50;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.vz = (Math.random() - 0.5) * 0.3;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
        if (this.z < -50 || this.z > 50) this.vz *= -1;
    }
}

class Network3D {
    constructor() {
        this.canvas = document.getElementById('network-canvas');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.numNodes = 50;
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

    drawTriangle(n1, n2, n3, dist) {
        const avgZ = (n1.z + n2.z + n3.z) / 3;
        const opacity = Math.max(0, 0.08 * (1 - dist / this.maxDistance) * (1 + avgZ / 100));

        // Simple fill
        this.ctx.fillStyle = `rgba(0, 217, 255, ${opacity})`;
        this.ctx.beginPath();
        this.ctx.moveTo(n1.x, n1.y);
        this.ctx.lineTo(n2.x, n2.y);
        this.ctx.lineTo(n3.x, n3.y);
        this.ctx.closePath();
        this.ctx.fill();

        // Clean edges
        this.ctx.strokeStyle = `rgba(0, 217, 255, ${opacity * 3})`;
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    findTriangles() {
        const triangles = [];

        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dx1 = this.nodes[i].x - this.nodes[j].x;
                const dy1 = this.nodes[i].y - this.nodes[j].y;
                const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);

                if (dist1 < this.maxDistance) {
                    for (let k = j + 1; k < this.nodes.length; k++) {
                        const dx2 = this.nodes[j].x - this.nodes[k].x;
                        const dy2 = this.nodes[j].y - this.nodes[k].y;
                        const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

                        const dx3 = this.nodes[k].x - this.nodes[i].x;
                        const dy3 = this.nodes[k].y - this.nodes[i].y;
                        const dist3 = Math.sqrt(dx3 * dx3 + dy3 * dy3);

                        if (dist2 < this.maxDistance && dist3 < this.maxDistance) {
                            const avgDist = (dist1 + dist2 + dist3) / 3;
                            triangles.push({
                                nodes: [this.nodes[i], this.nodes[j], this.nodes[k]],
                                distance: avgDist,
                                avgZ: (this.nodes[i].z + this.nodes[j].z + this.nodes[k].z) / 3
                            });
                        }
                    }
                }
            }
        }

        triangles.sort((a, b) => a.avgZ - b.avgZ);
        return triangles;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update nodes
        this.nodes.forEach(node => node.update());

        // Draw triangles
        const triangles = this.findTriangles();
        triangles.forEach(tri => {
            this.drawTriangle(tri.nodes[0], tri.nodes[1], tri.nodes[2], tri.distance);
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new Network3D();
});