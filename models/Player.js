module.exports= (sequelize, DataTypes) =>{
    const Player = sequelize.define("Player",{
        name:{
             type: DataTypes.STRING,
            allowNull: false,
        },
        position:{ 
            type: DataTypes.STRING,
            allowNull: false,},
       
    });
    Player.associate = (models) =>{
        Player.belongsTo(models.Team)
    };
    return Player;
};