module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('join', (userId) => {
            if (userId) {
                socket.join(userId);
                console.log(`User ${queryId(socket)} joined room ${userId}`);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};

function queryId(socket) {
    return socket.id;
}
