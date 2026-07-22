import {
	Notice,
	Plugin,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	RockSolidPluginSettings,
	RockSolidSettingTab,
} from './settings';

export default class RockSolidPlugin extends Plugin {
	settings!: RockSolidPluginSettings;

	async onload() {
		await this.loadSettings();

		// This creates an icon in the left ribbon.
		this.addRibbonIcon('dice', 'Sample', (_evt: MouseEvent) => {
			// Called when the user clicks the icon.
			new Notice('This is a notice!');
		});

		// This adds a status bar item to the bottom of the app. Does not work on mobile apps.
		const statusBarItemEl = this.addStatusBarItem();
		statusBarItemEl.setText('Status bar text');

		// This adds a settings tab so the user can configure various aspects of the plugin
		this.addSettingTab(new RockSolidSettingTab(this.app, this));

		// If the plugin hooks up any global DOM events (on parts of the app that doesn't belong to this plugin)
		// Using this function will automatically remove the event listener when this plugin is disabled.
		this.registerDomEvent(activeDocument, 'click', (_evt: MouseEvent) => {
			new Notice('Click');
		});
	}

	onunload() { /* TODO: document why this method 'onunload' is empty */ }

	async loadSettings() {
		this.settings = {
			...DEFAULT_SETTINGS,
			...(await this.loadData()) as Partial<RockSolidPluginSettings>,
		};
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
