module.exports = (sequelize, DataTypes) => {
  const DownloadedFile = sequelize.define("DownloadedFile", {
   
    fileName: { type: DataTypes.STRING, allowNull: false },
    fileUrl: { type: DataTypes.STRING, allowNull: false },
    downloadedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  });

DownloadedFile.associate = (models) => {
DownloadedFile.belongsTo(models.Users, {
      foreignKey: 'userId'
    });
  };
  return DownloadedFile;
};