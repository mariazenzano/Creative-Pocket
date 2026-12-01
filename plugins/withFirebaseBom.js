const { withProjectBuildGradle } = require("expo/config-plugins");

module.exports = function withFirebaseBom(config, { bom = "34.1.0" } = {}) {
  return withProjectBuildGradle(config, (config) => {
    const firebaseConfig = `
project.ext {
  set('react-native', [versions: [firebase: [bom: '${bom}']]])
}
`;

    if (!config.modResults.contents.includes(firebaseConfig.trim())) {
      config.modResults.contents += firebaseConfig;
    }

    return config;
  });
};
