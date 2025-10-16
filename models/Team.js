module.exports= (sequelize, DataTypes) =>{
    const Team = sequelize.define("Team",{
        name:{
             type: DataTypes.STRING,
            allowNull: false,
        },
    });
    Team.associate = (models) =>{
        Team.hasMany(models.Player)
        Team.hasMany(models.Match,{
            foregforeignKey: "home_team_id",
        });
        Team.hasMany(models.Match,{
            foregforeignKey: "away_team_id",
        });
        Team.hasMany(models.Match,{
            foregforeignKey: "winner_id",
        });  
    };
    return Team;
};