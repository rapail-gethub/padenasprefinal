module.exports= (sequelize, DataTypes) =>{
    const Match = sequelize.define("Match",{
        home_team_id:{
             type: DataTypes.INTEGER,
            allowNull: false,
        },
        away_team_id:{
             type: DataTypes.INTEGER,
            allowNull: false,
        },
        schedule_date:{
             type: DataTypes.DATE,
            allowNull: false,
        },
        location:{
             type: DataTypes.STRING,
            allowNull: false,
        },
        home_score:{
             type: DataTypes.INTEGER,
            allowNull: false,
        },
        away_score:{
             type: DataTypes.INTEGER,
            allowNull: false,
        },
        winner_id:{
             type: DataTypes.INTEGER,
            allowNull: false,
        },
    });
    Match.associate = (models) =>{
        Match.belongsTo(models.Team,{
            foregforeignKey: "home_team_id",
        });
        Match.belongsTo(models.Team,{
            foregforeignKey: "away_team_id",
        });
        Match.belongsTo(models.Team,{
            foregforeignKey: "winner_id",
        });  
    };
    return Match;
};