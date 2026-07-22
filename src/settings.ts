import { App, PluginSettingTab, Setting } from 'obsidian';
import RockSolidPlugin from './main';

export interface RockSolidPluginSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: RockSolidPluginSettings = {
	mySetting: 'default',
};

export class RockSolidSettingTab extends PluginSettingTab {
	plugin: RockSolidPlugin;

	constructor(app: App, plugin: RockSolidPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Settings #1')
			.setDesc("It's a secret")
			.addText((text) =>
				text
					.setPlaceholder('Enter your secret')
					.setValue(this.plugin.settings.mySetting)
					.onChange(async (value) => {
						this.plugin.settings.mySetting = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
