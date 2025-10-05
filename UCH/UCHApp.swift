//
//  UCHApp.swift
//  UCH
//
//  Created by Pham Anh Tuan on 5/10/25.
//

import SwiftUI
import CoreData

@main
struct UCHApp: App {
    let persistenceController = PersistenceController.shared

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environment(\.managedObjectContext, persistenceController.container.viewContext)
        }
    }
}
